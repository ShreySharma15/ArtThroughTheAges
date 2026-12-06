![Art Through the Ages — an interactive collection of Indian art history](docs/assets/banner.svg)

# Art Through the Ages

Explore Indian art history through a chronological museum journey, artifact close-ups and interactive interpretation.

![Next.js](docs/assets/badges/nextjs.svg) ![React](docs/assets/badges/react.svg) ![TypeScript](docs/assets/badges/typescript.svg) ![Tailwind CSS](docs/assets/badges/tailwindcss.svg) ![Three.js](docs/assets/badges/threejs.svg)

### [Enter the live museum →](https://art-through-the-ages.vercel.app)

 [Explore the source collection](data/artifacts.ts) · [Existing source register](docs/sources/assets.md) · [Source verification and documentation visual scope](docs/sources/publication-notes.md)

Documentation visuals below use original project geometry and a source-based architecture diagram. Collection screenshots are omitted because the composite image-to-source mapping and attribution have not been fully reconciled; existing application artwork is unchanged.

## Inside the museum

- Follow seven historical periods through the timeline and its era navigation.
- Search the archive by artifact, period name, material or location, and filter by period.
- Open artifact detail pages with image magnification, historical context and hotspot annotations.
- Explore a procedural Nataraja scene, geographic map and side-by-side artifact comparison.
- Answer the educational quiz with hints and feedback; control optional audio from the navigation.

The Nataraja is an educational **procedural digital reconstruction**, not a laser scan of the museum bronze. Responsive styles and motion preferences exist in source; they are not a claim of comprehensive accessibility or device certification.

## How it is built

![Source-based architecture linking typed collection data, Next.js routes, local artwork assets and interactive experiences](docs/assets/architecture.svg)

The App Router reads the local typed collection. Artifact pages define `generateStaticParams`; client components handle search, filters, hotspots, comparison, quiz state, map interactions and the React Three Fiber scene. No application database or backend API is defined in this tree.

| Path | Responsibility |
|---|---|
| `app/page.tsx` | Composes `Hero`, `Timeline`, `NatarajaScene`, `IndiaMap`, `CompareMode`, `Quiz` and `JourneyComplete` |
| `app/explore/page.tsx` | Search and period-filtered archive |
| `app/artifact/[slug]/page.tsx` | Artifact detail route and static parameters |
| `app/quiz/page.tsx` | Dedicated quiz route |
| `components/artifacts/` | Detail, metadata, image viewer and hotspot components |
| `components/layout/AudioController.tsx` | Audio controls; synthesis/player logic is in `lib/soundEffects.ts` |
| `data/`, `types/` | Collection content and TypeScript contracts |
| `public/images/` | Existing artwork and map assets |

See [the research notes](docs/research/artifacts.md), [period notes](docs/research/periods.md) and [application design system](docs/design/design-system.md) for deeper context.

## Run locally

Use **Node.js 20.9.0 or newer** (the locked Next.js requirement) and npm 9 or newer.

```sh
git clone https://github.com/ShreySharma15/ArtThroughTheAges.git
cd ArtThroughTheAges
npm ci
npm run dev
```

Open `http://localhost:3000`. No API key is required; [`.env.example`](.env.example) documents the optional site URL. The lockfile determines exact installed versions. The current manifest declares Next.js 16.3.5 and React 19.2.8.

```sh
npm run lint
npx tsc --noEmit
npm run build
npm start
```

These are available verification/build commands, **not newly recorded passing results**. This documentation refresh did not install dependencies or run a local Next.js build. The public homepage and archive returned HTTP 200 during capture; that does not validate every route or interaction.

## Boundaries and credits

The project is an educational exploration of Indian art. Source content and photographs are not independently certified by this README. Existing asset provenance is preserved in [docs/sources/assets.md](docs/sources/assets.md); that register and some former README credits contain differing photographer/licence descriptions, so verify the original source before redistributing individual images. No artwork was copied into the original geometric banner.

Existing dependency advisory findings remain a separate remediation task; this visual refresh changes no dependencies, application logic or deployment settings. No performance benchmark or production-readiness claim is made.

Thanks to the National Museum in New Delhi, the Archaeological Survey of India, Cleveland Museum of Art, Smithsonian's Freer Gallery, Sri Chitra Art Gallery, credited photographers and the open-source framework maintainers. No repository software licence file was identified; this update does not add or change a licence. Image licences remain separate from software licensing.


[Technology icon notices](docs/assets/badges/THIRD_PARTY_NOTICES.md).
