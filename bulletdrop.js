// ==========================================
// BulletDrop Game Page - Interactive Features
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ==========================================
    // Download Button Interactions
    // ==========================================

    const downloadBtns = document.querySelectorAll('.download-btn');
    
    downloadBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const platform = this.getAttribute('data-platform') || 'unknown';
            const fileName = this.getAttribute('download') || 'file';
            
            // Show feedback
            const originalText = this.innerHTML;
            
            // Disable button temporarily
            this.style.pointerEvents = 'none';
            this.style.opacity = '0.7';
            
            // Show downloading message
            this.innerHTML = `
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="spin">
                    <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                </svg>
                Downloading...
            `;
            
            // Add spinning animation
            const svg = this.querySelector('svg');
            if (svg) {
                svg.style.animation = 'spin 1s linear infinite';
            }
            
            // Log download attempt
            console.log(`[BulletDrop] Downloading ${platform} version: ${fileName}`);
            
            // Restore button after delay
            setTimeout(() => {
                this.innerHTML = originalText;
                this.style.pointerEvents = 'auto';
                this.style.opacity = '1';
                
                // Show success message
                this.textContent = '✓ Download Started';
                this.style.background = this.classList.contains('android-btn') ? '#3d7a4e' : '#3d566e';
                
                setTimeout(() => {
                    this.innerHTML = originalText;
                    this.style.background = '';
                }, 1500);
                
            }, 2000);
            
            // Track download
            trackDownload(platform, fileName);
        });
    });

    // ==========================================
    // Download Tracking
    // ==========================================
    
    function trackDownload(platform, fileName) {
        const timestamp = new Date().toISOString();
        const downloadData = {
            game: 'BulletDrop',
            platform: platform,
            file: fileName,
            timestamp: timestamp
        };
        
        console.log('[BulletDrop] Download tracked:', downloadData);
    }

    // ==========================================
    // Keyboard Shortcuts
    // ==========================================
    
    document.addEventListener('keydown', function(e) {
        // Press 'Escape' to go back to portfolio
        if (e.key === 'Escape') {
            const backLink = document.querySelector('.back-button');
            if (backLink) {
                window.location.href = backLink.getAttribute('href');
            }
        }
    });

    // ==========================================
    // Add CSS Animation
    // ==========================================
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = `
        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
        
        .spin {
            display: inline-block;
            animation: spin 1s linear infinite;
        }
    `;
    document.head.appendChild(styleSheet);

    // ==========================================
    // Page Load Animation
    // ==========================================
    
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.4s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 80);
    
    console.log('[BulletDrop] Page loaded successfully');
});