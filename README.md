# convert-image-to-webp

[![npm version](https://img.shields.io/npm/v/convert-image-to-webp.svg)](https://www.npmjs.com/package/convert-image-to-webp)
[![license](https://img.shields.io/npm/l/convert-image-to-webp.svg)](./LICENSE)
[![good first issues](https://img.shields.io/github/issues/Lee-Dongwook/convert-image-to-webp/good%20first%20issue?label=good%20first%20issues&color=7057ff)](https://github.com/Lee-Dongwook/convert-image-to-webp/labels/good%20first%20issue)

Effortlessly convert your images to **WebP** for optimized performance and reduced file sizes — folder-level or file-level, with a minimal async API.

## 📦 Installation

```bash
npm install convert-image-to-webp
```

## 🚀 Features

- Converts `.jpg`, `.png`, `.jpeg` files to WebP
- Configurable WebP quality (defaults to `75`)
- Folder-level and file-level conversion
- Warns about oversized images in Sharp folder mode (width > 5000px)
- Minimal, promise-based API

## 🛠️ Usage

### Convert a folder of images

Converted files are written to a `webp/` subfolder next to each source image.

```ts
import { optimizeFolder } from "convert-image-to-webp";

async function main() {
  try {
    await optimizeFolder("./images", "webp", { quality: 90 });
    console.log("Images converted to WebP successfully!");
  } catch (error) {
    console.error("An error occurred:", error);
  }
}

main();
```

### Convert specific files

```ts
import { optimizeImages } from "convert-image-to-webp";

async function main() {
  try {
    const files = ["./images/image1.jpg", "./images/image2.png"];
    await optimizeImages(files, "webp");
    console.log("Specific images converted to WebP successfully!");
  } catch (error) {
    console.error("An error occurred:", error);
  }
}

main();
```

### Process one file with Sharp

Use a working copy: `"sharp"` writes back to the source directory and can
overwrite the input. It does not create a WebP copy or resize the image.

```ts
import { optimizeImages } from "convert-image-to-webp";

async function main() {
  const [results] = await optimizeImages(["./working/photo.jpg"], "sharp");
  if (results?.length) {
    console.log("Processed:", results[0]?.destinationPath);
  }
}

main().catch(console.error);
```

## 📂 API Reference

### `optimizeFolder(folderPath: string, plugin: string, options?: OptimizeOptions): Promise<void>`

Recursively finds supported images in a folder and processes them with the selected plugin.

| Parameter         | Type     | Description                                         |
| ----------------- | -------- | --------------------------------------------------- |
| `folderPath`      | `string` | Path to the folder containing images.               |
| `plugin`          | `string` | `"webp"` to convert to WebP, or `"sharp"` in place. |
| `options.quality` | `number` | Optional WebP quality (default `75`).               |

Throws if `folderPath` does not exist.

### `optimizeImages(files: string[], plugin: string, options?: OptimizeOptions)`

Processes a specific list of image files. The return type is
`Promise<(import("imagemin").Result[] | undefined)[]>`: each position corresponds
to one input path. Unsupported extensions and caught processing errors produce
`undefined` for that path.

| Parameter         | Type       | Description                                         |
| ----------------- | ---------- | --------------------------------------------------- |
| `files`           | `string[]` | Array of file paths to convert.                     |
| `plugin`          | `string`   | `"webp"` to convert to WebP, or `"sharp"` in place. |
| `options.quality` | `number`   | Optional WebP quality (default `75`).               |

## ⚙️ Configuration

Both functions accept an optional third argument, `{ quality?: number }`.
Higher values preserve more detail and usually produce larger files.
For WebP, use a finite number greater than `0` and at most `100`. Invalid
values throw a `RangeError`. The Sharp plugin ignores this option.

| Plugin    | Output                                 | Options                     |
| --------- | -------------------------------------- | --------------------------- |
| `"webp"`  | A `webp/` subfolder next to each input | Defaults to quality `75`    |
| `"sharp"` | Same directory as the input            | Width check only; no resize |

## ⚠️ Notes

- Unsupported file formats are skipped with a console message.
- `optimizeFolder(path, "sharp")` warns after processing images wider than 5000px. Calling `optimizeImages` directly does not print that folder summary.

## 👨‍💻 Development

```bash
# Clone
git clone https://github.com/Lee-Dongwook/convert-image-to-webp.git
cd convert-image-to-webp

# Install
npm install

# Build
npm run build
```

Contributions are welcome! New here? Check out the [**good first issues**](https://github.com/Lee-Dongwook/convert-image-to-webp/labels/good%20first%20issue) and see [CONTRIBUTING.md](./CONTRIBUTING.md) to get started. Feel free to open an [issue](https://github.com/Lee-Dongwook/convert-image-to-webp/issues) or a pull request.

## 📄 License

Licensed under the [MIT License](./LICENSE).
