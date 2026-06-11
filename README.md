# @freshgalangmandiri/buttonui

React UI button components, published privately to GitHub Packages.

## Installation

Tambahkan `.npmrc` di project Anda:

```
@freshgalangmandiri:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=YOUR_GITHUB_TOKEN
```

Lalu install:

```bash
npm install @freshgalangmandiri/buttonui
```

## Usage

```tsx
import { Button } from "@freshgalangmandiri/buttonui";

export default function App() {
  return (
    <Button variant="primary" size="md" onClick={() => alert("Klik!")}>
      Klik Saya
    </Button>
  );
}
```

## Props

| Prop        | Type                                              | Default     | Keterangan                    |
|-------------|---------------------------------------------------|-------------|-------------------------------|
| `variant`   | `primary` \| `secondary` \| `danger` \| `ghost` \| `outline` | `primary` | Gaya tombol         |
| `size`      | `sm` \| `md` \| `lg`                             | `md`        | Ukuran tombol                 |
| `loading`   | `boolean`                                         | `false`     | Tampilkan spinner             |
| `fullWidth` | `boolean`                                         | `false`     | Lebar penuh container         |
| `leftIcon`  | `ReactNode`                                       | —           | Icon sebelum label            |
| `rightIcon` | `ReactNode`                                       | —           | Icon setelah label            |
| `disabled`  | `boolean`                                         | `false`     | Nonaktifkan tombol            |

## Publish Manual

```bash
export NPM_TOKEN=ghp_your_token_here
npm run build
npm publish
```

## License

MIT
# buttonui
