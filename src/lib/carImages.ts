// Past-car photos live in src/assets/pastcars so Astro can optimize them.
const images = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/pastcars/*.{jpg,JPG,jpeg,png}',
  { eager: true },
);

/** Look up a car photo by its file name (e.g. "images/pastcars/2022.jpg" or "2022.jpg"). */
export function getCarImage(photoUrl: string): ImageMetadata | undefined {
  const fileName = photoUrl.split('/').pop();
  return images[`../assets/pastcars/${fileName}`]?.default;
}
