# Photo Gallery

A beautiful, responsive photo gallery built with Next.js that displays photos from Cloudinary in a dynamic masonry grid layout.

## Features

- **Masonry Grid Layout**: Dynamic and visually appealing arrangement of photos
- **Cloudinary Integration**: Fetches and displays photos from Cloudinary
- **Filtering**: Filter photos by collection and year
- **Modal View**: Click on photos to view them in a larger modal with additional details
- **Photo Metadata**: Displays location and date for each photo
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Accessibility**: Full keyboard navigation support, ARIA labels, and screen reader compatibility
- **Optimized Images**: Automatic image optimization for fast loading times

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Cloudinary account (optional - mock data provided for development)

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

1. Set up environment variables (copy from example):

```bash
cp .env.local.example .env.local
```

1. Add your Cloudinary credentials to `.env.local`:

```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
```

### Development

Start the development server with SCSS watching:

```bash
# Start the Next.js dev server
npm run dev

# In another terminal, watch SCSS files (optional)
npm run sass
```

Open [http://localhost:3000](http://localhost:3000) to view the gallery.

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── api/photos/      # API route for fetching photos
│   ├── actions.ts       # Server actions
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Home page
├── components/
│   ├── Gallery.tsx      # Main gallery component
│   ├── GalleryFilters.tsx # Filter controls
│   ├── GalleryItem.tsx  # Individual photo card
│   ├── Header.tsx       # Page header
│   └── PhotoModal.tsx   # Full-size photo modal
├── lib/
│   └── cloudinary.ts    # Cloudinary utilities
├── styles/
│   └── scss/            # SCSS source files
│       ├── components/  # Component styles
│       ├── pages/       # Page styles
│       └── _references.scss # Design tokens
└── types/
    └── gallery.ts       # TypeScript types
```

## Cloudinary Setup

### Folder Structure

Create a folder in your Cloudinary account (default: `photo_gallery`) and upload your photos.

### Photo Metadata

For each photo, you can add custom metadata in Cloudinary's contextual metadata:

- `location`: Where the photo was taken
- `date_taken`: Date the photo was taken (ISO format)
- `collection`: Collection/category name
- `title`: Photo title
- `alt`: Alt text for accessibility

### Environment Variables

| Variable | Description |
|----------|-------------|
| `CLOUDINARY_CLOUD_NAME` | Your Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Your Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Your Cloudinary API secret |
| `CLOUDINARY_FOLDER` | Folder name in Cloudinary (default: `photo_gallery`) |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Cloud name for client-side components |

## Styling

This project uses SCSS for styling with a comprehensive design token system defined in `_references.scss`:

- **Colors**: Background, text, and state colors
- **Typography**: Font families, sizes, and weights
- **Spacing**: Consistent spacing scale
- **Breakpoints**: Responsive design mixins

### Custom Fonts

- **Akshar**: Titles
- **Roboto Mono**: Primary text
- **Roboto**: Secondary elements

### Compiling SCSS

```bash
npm run sass
```

## Accessibility

The gallery implements various accessibility features:

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation (Tab, Enter, Space, Arrow keys, Escape)
- Focus management in modals
- Screen reader announcements for filter changes
- Skip to content link
- High contrast mode support

## Technologies Used

- [Next.js 16](https://nextjs.org/) - React framework
- [React 19](https://react.dev/) - UI library
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Cloudinary](https://cloudinary.com/) - Image management
- [SCSS](https://sass-lang.com/) - Styling

## License

MIT
