// @vitest-environment jsdom
import sharp from "sharp";
import { expect, it } from "vitest";
import { extractMetadata, resolveMetadataVariable } from "@/lib/file-metadata";
import type { ImageMetadata } from "@/lib/file-metadata/types";

it.each([
	["S", "W", "-33.5000_-70.2500"],
	["N", "E", "33.5000_70.2500"],
])("reads signed decimal coordinates from standard %s/%s EXIF tags", async (latRef, lonRef, expected) => {
	const jpeg = await sharp({ create: { width: 1, height: 1, channels: 3, background: "white" } })
		.withExif({
			IFD3: {
				GPSLatitudeRef: latRef,
				GPSLatitude: "33/1 30/1 0/1",
				GPSLongitudeRef: lonRef,
				GPSLongitude: "70/1 15/1 0/1",
			},
		})
		.jpeg()
		.toBuffer();
	const metadata = await extractMetadata(new File([Uint8Array.from(jpeg)], "photo.jpg"));
	expect(resolveMetadataVariable("exif.gps", metadata)).toBe(expected);
});

it("omits coordinates with missing hemisphere references", async () => {
	const jpeg = await sharp({ create: { width: 1, height: 1, channels: 3, background: "white" } })
		.withExif({ IFD3: { GPSLatitude: "33/1 30/1 0/1", GPSLongitude: "70/1 15/1 0/1" } })
		.jpeg()
		.toBuffer();
	const metadata = await extractMetadata(new File([Uint8Array.from(jpeg)], "photo.jpg"));
	expect(metadata?.kind).toBe("image");
	expect(resolveMetadataVariable("exif.gps", metadata)).toBeNull();
});

it("rejects unusable coordinates and accepts zero", () => {
	for (const latitude of [[33, 30, 0], NaN, Infinity, 91]) {
		const metadata = { kind: "image", gps: { latitude, longitude: 0 } } as ImageMetadata;
		expect(resolveMetadataVariable("exif.gps", metadata)).toBeNull();
	}
	expect(
		resolveMetadataVariable("exif.gps", { kind: "image", gps: { latitude: 0, longitude: 0 } }),
	).toBe("0.0000_0.0000");
});
