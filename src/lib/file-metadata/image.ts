import type { ImageMetadata } from "./types";

const IMAGE_EXTENSIONS = new Set([
	"jpg",
	"jpeg",
	"png",
	"heic",
	"heif",
	"webp",
	"tiff",
	"tif",
	"avif",
]);

export function isImageFile(ext: string): boolean {
	return IMAGE_EXTENSIONS.has(ext.toLowerCase().replace(".", ""));
}

export function isValidGps(gps: ImageMetadata["gps"]): gps is NonNullable<ImageMetadata["gps"]> {
	return (
		!!gps &&
		Number.isFinite(gps.latitude) &&
		Math.abs(gps.latitude) <= 90 &&
		Number.isFinite(gps.longitude) &&
		Math.abs(gps.longitude) <= 180
	);
}

export async function extractImageMetadata(file: File): Promise<ImageMetadata> {
	// Dynamic import to avoid bundling exifr when not needed
	const exifr = await import("exifr");

	const exif = await exifr.parse(file, {
		pick: [
			"DateTimeOriginal",
			"CreateDate",
			"Make",
			"Model",
			"ImageWidth",
			"ImageHeight",
			"ExifImageWidth",
			"ExifImageHeight",
			"ISO",
			"FNumber",
			"ExposureTime",
			"FocalLength",
			"GPSLatitude",
			"GPSLatitudeRef",
			"GPSLongitude",
			"GPSLongitudeRef",
		],
	});

	if (!exif) {
		return { kind: "image" };
	}

	// exifr derives signed decimal degrees when the DMS tags and hemisphere references are read together.
	const gps = { latitude: exif.latitude, longitude: exif.longitude };
	const hasReferences =
		(exif.GPSLatitudeRef === "N" || exif.GPSLatitudeRef === "S") &&
		(exif.GPSLongitudeRef === "E" || exif.GPSLongitudeRef === "W");

	return {
		kind: "image",
		dateTime: exif.DateTimeOriginal || exif.CreateDate || undefined,
		cameraMake: exif.Make || undefined,
		cameraModel: exif.Model || undefined,
		width: exif.ExifImageWidth || exif.ImageWidth || undefined,
		height: exif.ExifImageHeight || exif.ImageHeight || undefined,
		iso: exif.ISO || undefined,
		fNumber: exif.FNumber || undefined,
		exposureTime: exif.ExposureTime || undefined,
		focalLength: exif.FocalLength || undefined,
		gps: hasReferences && isValidGps(gps) ? gps : undefined,
	};
}
