# Image Resizer & Background Remover

A modern, responsive web application for resizing images, removing backgrounds, and downloading processed images with ease.

## Features

### 🖼️ Image Resizing
- **Custom Dimensions**: Set specific width and height in pixels
- **Aspect Ratio Maintenance**: Automatically maintain original proportions
- **Auto-sizing**: Leave dimensions empty to keep original size
- **Real-time Preview**: See changes instantly in the preview section

### 🎨 Background Removal
- **Smart Detection**: Automatically detects and removes light backgrounds
- **Transparency Support**: Creates transparent backgrounds for removed areas
- **Custom Background Color**: Choose any color for the new background

### 💾 Save & Download
- **High Quality**: Download processed images in full resolution
- **PNG Format**: Preserves transparency and quality
- **Instant Download**: One-click download after processing

### 🎯 User Experience
- **Drag & Drop**: Simply drag images onto the upload area
- **Click to Upload**: Traditional file browser option available
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Modern UI**: Beautiful gradient design with smooth animations

## How to Use

### 1. Upload an Image
- **Drag and drop** an image file onto the upload area, or
- **Click** the upload area to browse and select a file
- Supported formats: JPG, PNG, GIF, WebP, and other common image formats

### 2. Configure Settings
- **Resize Options**:
  - Enter desired width and/or height in pixels
  - Check "Maintain Aspect Ratio" to keep proportions
  - Leave fields empty to keep original size
- **Background Options**:
  - Click "Remove Background" to automatically remove light backgrounds
  - Choose a background color for the processed image

### 3. Process and Download
- Click **"Process Image"** to apply your settings
- Preview the result in the "Processed Image" section
- Click **"Download"** to save the processed image
- Use **"Reset"** to start over with a new image

## Technical Details

### Browser Compatibility
- Modern browsers with HTML5 Canvas support
- Chrome, Firefox, Safari, Edge (latest versions)
- Mobile browsers supported

### Image Processing
- Client-side processing using HTML5 Canvas API
- No server upload required - all processing happens locally
- Maintains image quality during resizing
- Background removal uses brightness threshold detection

### File Size Limits
- Limited by browser memory and canvas size limits
- Recommended: Images under 10MB for optimal performance
- Very large images may cause browser slowdown

## Installation

1. **Download** all files to a local directory
2. **Open** `index.html` in your web browser
3. **Start using** the application immediately

No server setup or dependencies required!

## File Structure

```
resize_my_image/
├── index.html          # Main application file
├── styles.css          # CSS styling and responsive design
├── script.js           # JavaScript functionality
└── README.md           # This documentation
```

## Browser Security Notes

- The application runs entirely in your browser
- No data is sent to external servers
- Images are processed locally for privacy
- Download functionality uses browser's native download capabilities

## Troubleshooting

### Common Issues

**Image won't upload:**
- Ensure the file is a valid image format
- Check that the file isn't corrupted
- Try a different image file

**Background removal not working:**
- Works best with light/white backgrounds
- Complex backgrounds may require manual editing
- Try adjusting the image brightness first

**Download not working:**
- Ensure the image has been processed first
- Check browser download settings
- Try right-clicking the download button

**Performance issues:**
- Use smaller image files for better performance
- Close other browser tabs to free up memory
- Try refreshing the page if processing is slow

## Future Enhancements

Potential features for future versions:
- Advanced background removal with AI
- Multiple image batch processing
- Additional image filters and effects
- Cloud storage integration
- Social media optimization presets

## License

This project is open source and available under the MIT License.

---

**Enjoy using the Image Resizer & Background Remover!** 🎉
