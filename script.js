class ImageProcessor {
    constructor() {
        this.originalImage = null;
        this.processedImage = null;
        this.originalCanvas = document.getElementById('originalCanvas');
        this.processedCanvas = document.getElementById('processedCanvas');
        this.originalCtx = this.originalCanvas.getContext('2d');
        this.processedCtx = this.processedCanvas.getContext('2d');
        
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        // File upload
        const uploadArea = document.getElementById('uploadArea');
        const fileInput = document.getElementById('fileInput');

        uploadArea.addEventListener('click', () => fileInput.click());
        uploadArea.addEventListener('dragover', this.handleDragOver.bind(this));
        uploadArea.addEventListener('drop', this.handleDrop.bind(this));
        fileInput.addEventListener('change', this.handleFileSelect.bind(this));

        // Controls
        document.getElementById('processImage').addEventListener('click', this.processImage.bind(this));
        document.getElementById('downloadImage').addEventListener('click', this.downloadImage.bind(this));
        document.getElementById('resetImage').addEventListener('click', this.resetImage.bind(this));
        document.getElementById('removeBackground').addEventListener('click', this.removeBackground.bind(this));

        // Aspect ratio maintenance
        const widthInput = document.getElementById('width');
        const heightInput = document.getElementById('height');
        const maintainAspectRatio = document.getElementById('maintainAspectRatio');

        widthInput.addEventListener('input', () => {
            if (maintainAspectRatio.checked && this.originalImage) {
                const ratio = this.originalImage.height / this.originalImage.width;
                heightInput.value = Math.round(widthInput.value * ratio);
            }
        });

        heightInput.addEventListener('input', () => {
            if (maintainAspectRatio.checked && this.originalImage) {
                const ratio = this.originalImage.width / this.originalImage.height;
                widthInput.value = Math.round(heightInput.value * ratio);
            }
        });
    }

    handleDragOver(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    handleDrop(e) {
        e.preventDefault();
        e.stopPropagation();
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            this.loadImage(files[0]);
        }
    }

    handleFileSelect(e) {
        const file = e.target.files[0];
        if (file) {
            this.loadImage(file);
        }
    }

    loadImage(file) {
        if (!file.type.startsWith('image/')) {
            alert('Please select a valid image file.');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            this.originalImage = new Image();
            this.originalImage.onload = () => {
                this.displayOriginalImage();
                this.showControls();
                this.setDefaultDimensions();
            };
            this.originalImage.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }

    displayOriginalImage() {
        const canvas = this.originalCanvas;
        const ctx = this.originalCtx;
        
        // Set canvas size to fit the image while maintaining aspect ratio
        const maxWidth = 400;
        const maxHeight = 400;
        const ratio = Math.min(maxWidth / this.originalImage.width, maxHeight / this.originalImage.height);
        
        canvas.width = this.originalImage.width * ratio;
        canvas.height = this.originalImage.height * ratio;
        
        ctx.drawImage(this.originalImage, 0, 0, canvas.width, canvas.height);
        
        document.getElementById('previewSection').style.display = 'grid';
    }

    setDefaultDimensions() {
        document.getElementById('width').value = this.originalImage.width;
        document.getElementById('height').value = this.originalImage.height;
    }

    showControls() {
        document.getElementById('controlsSection').style.display = 'grid';
    }

    async processImage() {
        if (!this.originalImage) {
            alert('Please upload an image first.');
            return;
        }

        this.showLoading('Processing image...');

        try {
            // Get dimensions
            const width = parseInt(document.getElementById('width').value) || this.originalImage.width;
            const height = parseInt(document.getElementById('height').value) || this.originalImage.height;
            const backgroundColor = document.getElementById('backgroundColor').value;

            // Create processed canvas
            const canvas = this.processedCanvas;
            const ctx = this.processedCtx;

            // Set canvas size
            const maxWidth = 400;
            const maxHeight = 400;
            const ratio = Math.min(maxWidth / width, maxHeight / height);
            
            canvas.width = width * ratio;
            canvas.height = height * ratio;

            // Fill background
            ctx.fillStyle = backgroundColor;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Draw resized image
            ctx.drawImage(this.originalImage, 0, 0, canvas.width, canvas.height);

            // Store the full-size processed image for download
            this.processedImage = await this.createFullSizeImage(width, height, backgroundColor);

            document.getElementById('downloadImage').disabled = false;
            this.hideLoading();

        } catch (error) {
            console.error('Error processing image:', error);
            alert('Error processing image. Please try again.');
            this.hideLoading();
        }
    }

    async createFullSizeImage(width, height, backgroundColor) {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        canvas.width = width;
        canvas.height = height;

        // Fill background
        ctx.fillStyle = backgroundColor;
        ctx.fillRect(0, 0, width, height);

        // Draw resized image
        ctx.drawImage(this.originalImage, 0, 0, width, height);

        return canvas;
    }

    async removeBackground() {
        if (!this.originalImage) {
            alert('Please upload an image first.');
            return;
        }

        this.showLoading('Removing background... This may take a few seconds.');

        try {
            // Create a temporary canvas to work with the image
            const tempCanvas = document.createElement('canvas');
            const tempCtx = tempCanvas.getContext('2d');
            
            tempCanvas.width = this.originalImage.width;
            tempCanvas.height = this.originalImage.height;
            tempCtx.drawImage(this.originalImage, 0, 0);

            // Get image data
            const imageData = tempCtx.getImageData(0, 0, tempCanvas.width, tempCanvas.height);
            const data = imageData.data;

            // Simple background removal algorithm
            // This is a basic implementation - for better results, you'd want to use a more sophisticated algorithm
            const threshold = 240; // Brightness threshold for background detection
            
            for (let i = 0; i < data.length; i += 4) {
                const r = data[i];
                const g = data[i + 1];
                const b = data[i + 2];
                
                // Calculate brightness
                const brightness = (r + g + b) / 3;
                
                // If pixel is bright enough, make it transparent
                if (brightness > threshold) {
                    data[i + 3] = 0; // Set alpha to 0 (transparent)
                }
            }

            // Put the processed image data back
            tempCtx.putImageData(imageData, 0, 0);

            // Create a new image from the processed canvas
            const processedImg = new Image();
            processedImg.onload = () => {
                this.originalImage = processedImg;
                this.displayOriginalImage();
                this.hideLoading();
            };
            processedImg.src = tempCanvas.toDataURL();

        } catch (error) {
            console.error('Error removing background:', error);
            alert('Error removing background. Please try again.');
            this.hideLoading();
        }
    }

    downloadImage() {
        if (!this.processedImage) {
            alert('Please process an image first.');
            return;
        }

        const link = document.createElement('a');
        link.download = 'processed-image.png';
        link.href = this.processedImage.toDataURL();
        link.click();
    }

    resetImage() {
        // Reset all inputs
        document.getElementById('width').value = '';
        document.getElementById('height').value = '';
        document.getElementById('backgroundColor').value = '#ffffff';
        document.getElementById('maintainAspectRatio').checked = true;

        // Clear canvases
        this.originalCtx.clearRect(0, 0, this.originalCanvas.width, this.originalCanvas.height);
        this.processedCtx.clearRect(0, 0, this.processedCanvas.width, this.processedCanvas.height);

        // Hide sections
        document.getElementById('controlsSection').style.display = 'none';
        document.getElementById('previewSection').style.display = 'none';
        document.getElementById('downloadImage').disabled = true;

        // Reset variables
        this.originalImage = null;
        this.processedImage = null;

        // Reset file input
        document.getElementById('fileInput').value = '';
    }

    showLoading(message) {
        document.getElementById('loadingText').textContent = message;
        document.getElementById('loadingOverlay').style.display = 'flex';
    }

    hideLoading() {
        document.getElementById('loadingOverlay').style.display = 'none';
    }
}

// Initialize the application when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new ImageProcessor();
});
