# MinimalVideo - Clean Video Editor Website

A modern, minimal video editor website built with HTML, CSS, and JavaScript. Perfect for quick video editing tasks with a clean and intuitive user interface.

## Features

✨ **Clean Design** - Minimalist UI with smooth animations and intuitive controls

🎬 **Video Preview** - Built-in video player with full controls

🔊 **Volume Control** - Adjust video volume from 0-100%

⚡ **Speed Control** - Playback speeds from 0.5x to 2x

🌟 **Brightness & Contrast** - Real-time video filtering

🔄 **Rotate** - Rotate video 90° at a time

✂️ **Trim** - Set start and end times for trimming

⬇️ **Download** - Download edited videos

🔄 **Reset** - Restore all original settings

## Getting Started

1. Open `index.html` in your web browser
2. Upload a video by clicking the upload area or dragging and dropping
3. Use the controls to adjust volume, speed, brightness, and contrast
4. Use the action buttons for additional editing features
5. Download your edited video when ready

## File Structure

```
video-editor-website/
├── index.html      # Main HTML structure
├── styles.css      # Styling and layout
├── script.js       # JavaScript functionality
└── README.md       # Documentation
```

## Technologies Used

- **HTML5** - Video element and structure
- **CSS3** - Modern styling with gradients and animations
- **JavaScript** - Video control and editing functionality

## Browser Compatibility

- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)

## Features Explained

### Volume Control
Adjust the audio level of your video from 0% to 100%.

### Speed Control
Change playback speed:
- 0.5x - Half speed
- 0.75x - Three-quarter speed
- 1x - Normal speed
- 1.25x - Slight speed up
- 1.5x - 50% faster
- 2x - Double speed

### Brightness & Contrast
Apply real-time filters to adjust video appearance:
- Brightness: 0-200%
- Contrast: 0-200%

### Rotate
Rotate video 90 degrees clockwise with each click (0°, 90°, 180°, 270°).

### Trim
Set custom start and end times to extract a portion of your video.

### Reset
Restore all settings to their default values with one click.

## Notes

- The trim feature shows a preview; actual video encoding requires backend processing or FFmpeg
- For production use, consider adding:
  - Server-side video processing with FFmpeg
  - Canvas-based video manipulation
  - WebGL filters for advanced effects
  - Audio track manipulation

## Future Enhancements

- [ ] Text overlay support
- [ ] Subtitle integration
- [ ] Multiple audio track support
- [ ] Watermark addition
- [ ] Color correction tools
- [ ] Transition effects
- [ ] Export quality options
- [ ] Video format conversion

## License

This project is open source and available under the MIT License.

## Support

For issues, feature requests, or suggestions, please open an issue on GitHub.

---

Made with ❤️ for video creators