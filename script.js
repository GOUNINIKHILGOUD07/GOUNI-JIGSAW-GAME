class JigsawPuzzle {
    constructor() {
        this.image = null;
        this.difficulty = 25;
        this.pieces = [];
        this.placedPieces = new Map();
        this.pieceSize = { width: 0, height: 0 };
        this.gridSize = { rows: 0, cols: 0 };
        this.currentGame = null;
        this.timerInterval = null;
        this.timeRemaining = 600; // 10 minutes in seconds
        this.isTimerRunning = false;
        this.selectedCategoryImage = null;
        this.gameStartTime = null; // Track when game starts
        this.completionTime = null; // Time taken to complete (in seconds)
        
        this.initializeElements();
        this.initializeCategories();
        this.attachEventListeners();
        this.loadPreviousGames();
        this.loadRecords();
        this.displayRecords();
    }

    initializeElements() {
        // Screens
        this.menuScreen = document.getElementById('menu-screen');
        this.gameScreen = document.getElementById('game-screen');
        this.previousGamesScreen = document.getElementById('previous-games-screen');
        this.recordHistoryScreen = document.getElementById('record-history-screen');
        
        // Menu elements
        this.imageUpload = document.getElementById('image-upload');
        this.imagePreview = document.getElementById('image-preview');
        this.difficultySelect = document.getElementById('difficulty');
        this.startBtn = document.getElementById('start-btn');
        this.previousGamesBtn = document.getElementById('previous-games-btn');
        
        // Game elements
        this.backBtn = document.getElementById('back-btn');
        this.resetBtn = document.getElementById('reset-btn');
        this.gameTitle = document.getElementById('game-title');
        this.puzzleBoard = document.getElementById('puzzle-board');
        this.piecesArea = document.getElementById('pieces-area');
        this.timerDisplay = document.getElementById('timer-display');
        this.winMessage = document.getElementById('win-message');
        this.playAgainBtn = document.getElementById('play-again-btn');
        this.goToMenuBtn = document.getElementById('go-to-menu-btn');
        
        // Previous games elements
        this.backFromPreviousBtn = document.getElementById('back-from-previous-btn');
        this.previousGamesList = document.getElementById('previous-games-list');
        
        // Category elements
        this.browseCategoriesBtn = document.getElementById('browse-categories-btn');
        this.categoriesContainer = document.getElementById('categories-container');
        this.categoryTabs = document.getElementById('category-tabs');
        this.categoryImages = document.getElementById('category-images');
        
        // Record elements
        this.completionTimeDisplay = document.getElementById('completion-time-display');
        this.bestTimeDisplay = document.getElementById('best-time-display');
        this.recordStatus = document.getElementById('record-status');
        this.recordsDisplay = document.getElementById('records-display');
        this.viewHistoryBtn = document.getElementById('view-history-btn');
        this.backFromHistoryBtn = document.getElementById('back-from-history-btn');
        this.recordHistoryList = document.getElementById('record-history-list');
    }

    attachEventListeners() {
        this.imageUpload.addEventListener('change', (e) => this.handleImageUpload(e));
        this.startBtn.addEventListener('click', () => this.startGame());
        this.previousGamesBtn.addEventListener('click', () => this.showPreviousGames());
        this.backBtn.addEventListener('click', () => this.showMenu());
        this.resetBtn.addEventListener('click', () => this.resetGame());
        this.playAgainBtn.addEventListener('click', () => this.showMenu());
        this.goToMenuBtn.addEventListener('click', () => this.showMenu());
        this.backFromPreviousBtn.addEventListener('click', () => this.showMenu());
        this.browseCategoriesBtn.addEventListener('click', () => this.toggleCategories());
        this.viewHistoryBtn.addEventListener('click', () => this.showRecordHistory());
        this.backFromHistoryBtn.addEventListener('click', () => this.showMenu());
    }

    initializeCategories() {
        this.categories = {
            'Nature': [
                { name: 'Forest', url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=400&fit=crop' },
                { name: 'Mountains', url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop' },
                { name: 'Ocean', url: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=400&h=400&fit=crop' },
                { name: 'Sunset', url: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=400&h=400&fit=crop' }
            ],
            'Animals': [
                { name: 'Cat', url: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=400&fit=crop' },
                { name: 'Dog', url: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=400&h=400&fit=crop' },
                { name: 'Bird', url: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?w=400&h=400&fit=crop' },
                { name: 'Butterfly', url: 'https://images.unsplash.com/photo-1519677100203-a0e668c92439?w=400&h=400&fit=crop' }
            ],
            'Cities': [
                { name: 'Cityscape', url: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=400&fit=crop' },
                { name: 'Building', url: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=400&h=400&fit=crop' },
                { name: 'Bridge', url: 'https://images.unsplash.com/photo-1494522358652-f8aa75bfb037?w=400&h=400&fit=crop' },
                { name: 'Skyline', url: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=400&h=400&fit=crop' }
            ],
            'Abstract': [
                { name: 'Colors', url: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=400&h=400&fit=crop' },
                { name: 'Pattern', url: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=400&h=400&fit=crop' },
                { name: 'Art', url: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=400&fit=crop' },
                { name: 'Design', url: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=400&h=400&fit=crop' }
            ]
        };
        
        this.renderCategories();
    }

    renderCategories() {
        this.categoryTabs.innerHTML = '';
        const categoryNames = Object.keys(this.categories);
        
        categoryNames.forEach((categoryName, index) => {
            const tab = document.createElement('div');
            tab.className = 'category-tab' + (index === 0 ? ' active' : '');
            tab.textContent = categoryName;
            tab.dataset.category = categoryName;
            tab.addEventListener('click', () => this.selectCategory(categoryName));
            this.categoryTabs.appendChild(tab);
        });
        
        // Render images for first category
        if (categoryNames.length > 0) {
            this.renderCategoryImages(categoryNames[0]);
        }
    }

    selectCategory(categoryName) {
        // Update active tab
        this.categoryTabs.querySelectorAll('.category-tab').forEach(tab => {
            tab.classList.toggle('active', tab.dataset.category === categoryName);
        });
        
        // Render images for selected category
        this.renderCategoryImages(categoryName);
    }

    renderCategoryImages(categoryName) {
        this.categoryImages.innerHTML = '';
        const images = this.categories[categoryName] || [];
        
        images.forEach(image => {
            const imageItem = document.createElement('div');
            imageItem.className = 'category-image-item';
            imageItem.dataset.imageUrl = image.url;
            
            const img = document.createElement('img');
            img.src = image.url;
            img.alt = image.name;
            img.loading = 'lazy';
            
            // Handle image load errors with a fallback
            img.onerror = () => {
                // Create a colored placeholder if image fails to load
                const canvas = document.createElement('canvas');
                canvas.width = 200;
                canvas.height = 200;
                const ctx = canvas.getContext('2d');
                ctx.fillStyle = '#667eea';
                ctx.fillRect(0, 0, 200, 200);
                ctx.fillStyle = 'white';
                ctx.font = '20px Arial';
                ctx.textAlign = 'center';
                ctx.fillText(image.name, 100, 100);
                img.src = canvas.toDataURL();
            };
            
            imageItem.appendChild(img);
            imageItem.addEventListener('click', () => this.selectCategoryImage(image.url, imageItem));
            
            this.categoryImages.appendChild(imageItem);
        });
    }

    selectCategoryImage(imageUrl, imageElement) {
        // Remove selection from all images
        this.categoryImages.querySelectorAll('.category-image-item').forEach(item => {
            item.classList.remove('selected');
        });
        
        // Mark this image as selected
        imageElement.classList.add('selected');
        this.selectedCategoryImage = imageUrl;
        
        // Clear uploaded image
        this.imageUpload.value = '';
        
        // Load and preview the selected image
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
            this.image = img;
            this.imagePreview.innerHTML = `<img src="${imageUrl}" alt="Preview">`;
            this.imagePreview.style.display = 'block';
        };
        img.onerror = () => {
            alert('Error loading image. Please try another image.');
        };
        img.src = imageUrl;
    }

    toggleCategories() {
        const isHidden = this.categoriesContainer.classList.contains('hidden');
        if (isHidden) {
            this.categoriesContainer.classList.remove('hidden');
            this.browseCategoriesBtn.textContent = 'Hide Categories';
        } else {
            this.categoriesContainer.classList.add('hidden');
            this.browseCategoriesBtn.textContent = 'Categories';
        }
    }

    handleImageUpload(event) {
        const file = event.target.files[0];
        if (!file) return;

        // Clear category image selection
        this.selectedCategoryImage = null;
        this.categoryImages.querySelectorAll('.category-image-item').forEach(item => {
            item.classList.remove('selected');
        });

        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.crossOrigin = 'anonymous'; // Handle CORS if needed
            img.onload = () => {
                // Ensure image is fully loaded
                if (img.complete && img.naturalWidth > 0) {
                    this.image = img;
                    this.imagePreview.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
                    this.imagePreview.style.display = 'block';
                }
            };
            img.onerror = () => {
                alert('Error loading image. Please try another image.');
            };
            img.src = e.target.result;
        };
        reader.onerror = () => {
            alert('Error reading file. Please try again.');
        };
        reader.readAsDataURL(file);
    }

    calculateGridSize(pieceCount) {
        // Calculate grid dimensions based on piece count
        const sqrt = Math.sqrt(pieceCount);
        const cols = Math.ceil(sqrt);
        const rows = Math.ceil(pieceCount / cols);
        return { rows, cols };
    }

    generatePuzzlePieces() {
        if (!this.image) {
            alert('Please upload an image first!');
            return;
        }

        // Ensure image is fully loaded
        if (!this.image.complete || this.image.naturalWidth === 0) {
            alert('Image is still loading. Please wait a moment and try again.');
            return;
        }

        this.difficulty = parseInt(this.difficultySelect.value);
        const grid = this.calculateGridSize(this.difficulty);
        this.gridSize = grid;

        const boardRect = this.puzzleBoard.getBoundingClientRect();
        const boardWidth = Math.min(boardRect.width - 40, 400);
        const boardHeight = (boardWidth / grid.cols) * grid.rows;

        // Ensure minimum piece size for visibility
        const minPieceSize = 50;
        const calculatedWidth = boardWidth / grid.cols;
        const calculatedHeight = boardHeight / grid.rows;
        
        this.pieceSize = {
            width: Math.max(calculatedWidth, minPieceSize),
            height: Math.max(calculatedHeight, minPieceSize)
        };

        // Adjust board size to fit pieces
        const actualBoardWidth = this.pieceSize.width * grid.cols;
        const actualBoardHeight = this.pieceSize.height * grid.rows;
        this.puzzleBoard.style.width = actualBoardWidth + 40 + 'px';
        this.puzzleBoard.style.height = actualBoardHeight + 40 + 'px';

        this.pieces = [];
        this.placedPieces.clear();
        this.piecesArea.innerHTML = '';
        this.puzzleBoard.innerHTML = '';

        // Create all pieces first
        const piecesData = [];
        
        for (let row = 0; row < grid.rows; row++) {
            for (let col = 0; col < grid.cols; col++) {
                const index = row * grid.cols + col;
                if (index >= this.difficulty) break;

                // Create piece slot on board
                const slot = document.createElement('div');
                slot.className = 'piece-slot';
                slot.dataset.row = row;
                slot.dataset.col = col;
                // Set exact size matching pieces, with box-sizing to account for border
                slot.style.width = this.pieceSize.width + 'px';
                slot.style.height = this.pieceSize.height + 'px';
                slot.style.left = (col * this.pieceSize.width + 20) + 'px';
                slot.style.top = (row * this.pieceSize.height + 20) + 'px';
                slot.style.margin = '0';
                slot.style.padding = '0';
                slot.style.boxSizing = 'border-box';
                this.puzzleBoard.appendChild(slot);

                // Create puzzle piece canvas
                const pieceCanvas = document.createElement('canvas');
                pieceCanvas.width = this.pieceSize.width;
                pieceCanvas.height = this.pieceSize.height;
                const pieceCtx = pieceCanvas.getContext('2d');

                // Calculate source coordinates
                const sourceX = (col / grid.cols) * this.image.width;
                const sourceY = (row / grid.rows) * this.image.height;
                const sourceWidth = this.image.width / grid.cols;
                const sourceHeight = this.image.height / grid.rows;

                // Draw the piece
                try {
                    pieceCtx.drawImage(
                        this.image,
                        sourceX, sourceY, sourceWidth, sourceHeight,
                        0, 0, this.pieceSize.width, this.pieceSize.height
                    );

                    // Get image data URL
                    const imageData = pieceCanvas.toDataURL('image/png');
                    
                    // Verify the data URL is valid
                    if (imageData && imageData.length > 100) {
                        piecesData.push({
                            imageData: imageData,
                            row: row,
                            col: col
                        });
                    } else {
                        console.error('Failed to generate image data for piece', row, col);
                    }
                } catch (error) {
                    console.error('Error drawing piece:', error, row, col);
                }
            }
        }

        // Shuffle the pieces array
        this.shuffleArray(piecesData);

        // Create and add shuffled pieces to DOM
        piecesData.forEach(pieceData => {
            const piece = {
                element: this.createPieceElement(pieceData.imageData, pieceData.row, pieceData.col),
                row: pieceData.row,
                col: pieceData.col,
                placed: false
            };
            this.pieces.push(piece);
            this.piecesArea.appendChild(piece.element);
        });
    }

    createPieceElement(imageData, row, col) {
        const pieceDiv = document.createElement('div');
        pieceDiv.className = 'puzzle-piece';
        pieceDiv.dataset.row = row;
        pieceDiv.dataset.col = col;
        pieceDiv.style.width = this.pieceSize.width + 'px';
        pieceDiv.style.height = this.pieceSize.height + 'px';
        pieceDiv.style.flexShrink = '0';
        pieceDiv.style.margin = '0';
        pieceDiv.style.padding = '0';
        pieceDiv.style.boxSizing = 'border-box';

        const img = document.createElement('img');
        img.src = imageData;
        img.style.width = '100%';
        img.style.height = '100%';
        img.style.objectFit = 'cover';
        img.style.display = 'block';
        img.style.margin = '0';
        img.style.padding = '0';
        pieceDiv.appendChild(img);

        // Add drag functionality
        this.addDragListeners(pieceDiv, row, col);

        return pieceDiv;
    }

    addDragListeners(pieceElement, correctRow, correctCol) {
        let isDragging = false;
        let currentX, currentY, initialX, initialY;
        let offsetX = 0, offsetY = 0;
        let startX, startY;

        const startDrag = (clientX, clientY) => {
            // Don't allow dragging locked pieces
            if (pieceElement.classList.contains('locked')) {
                return;
            }
            
            if (pieceElement.classList.contains('placed') && !pieceElement.classList.contains('locked')) {
                // Allow removing placed but not locked pieces
                this.removePiece(pieceElement, correctRow, correctCol);
                return;
            }
            
            isDragging = true;
            startX = clientX;
            startY = clientY;
            
            // Get the current position of the element
            const rect = pieceElement.getBoundingClientRect();
            initialX = clientX - rect.left;
            initialY = clientY - rect.top;
            offsetX = 0;
            offsetY = 0;
            
            pieceElement.classList.add('dragging');
            pieceElement.style.zIndex = '10000';
            pieceElement.style.opacity = '1';
            pieceElement.style.position = 'fixed';
            pieceElement.style.left = rect.left + 'px';
            pieceElement.style.top = rect.top + 'px';
            pieceElement.style.margin = '0';
        };

        const drag = (clientX, clientY) => {
            if (!isDragging || pieceElement.classList.contains('locked')) return;
            
            // Calculate new position using fixed positioning
            const rect = pieceElement.getBoundingClientRect();
            const newX = clientX - initialX;
            const newY = clientY - initialY;
            
            pieceElement.style.left = newX + 'px';
            pieceElement.style.top = newY + 'px';
            pieceElement.style.transform = 'scale(1.1)';
            pieceElement.style.transition = 'none';
            pieceElement.style.willChange = 'transform, left, top';
            
            this.checkDropZone(clientX, clientY, pieceElement, correctRow, correctCol);
        };

        const endDrag = (clientX, clientY) => {
            if (!isDragging) return;
            isDragging = false;
            pieceElement.classList.remove('dragging');
            pieceElement.style.willChange = '';
            this.handleDrop(pieceElement, correctRow, correctCol, clientX, clientY);
        };

        // Touch events for mobile
        pieceElement.addEventListener('touchstart', (e) => {
            e.preventDefault();
            const touch = e.touches[0];
            startDrag(touch.clientX, touch.clientY);
        });

        pieceElement.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            e.preventDefault();
            const touch = e.touches[0];
            drag(touch.clientX, touch.clientY);
        });

        pieceElement.addEventListener('touchend', (e) => {
            if (!isDragging) return;
            e.preventDefault();
            const touch = e.changedTouches[0];
            endDrag(touch.clientX, touch.clientY);
        });

        // Mouse events for desktop
        const mouseMoveHandler = (e) => {
            if (isDragging) {
                drag(e.clientX, e.clientY);
            }
        };

        const mouseUpHandler = (e) => {
            if (isDragging) {
                endDrag(e.clientX, e.clientY);
            }
            document.removeEventListener('mousemove', mouseMoveHandler);
            document.removeEventListener('mouseup', mouseUpHandler);
        };

        pieceElement.addEventListener('mousedown', (e) => {
            e.preventDefault();
            startDrag(e.clientX, e.clientY);
            document.addEventListener('mousemove', mouseMoveHandler);
            document.addEventListener('mouseup', mouseUpHandler);
        });
    }

    removePiece(pieceElement, row, col) {
        // Only allow removing if piece is not locked
        if (pieceElement.classList.contains('locked')) {
            return; // Can't remove locked pieces
        }
        
        const key = `${row}-${col}`;
        if (this.placedPieces.has(key)) {
            this.placedPieces.delete(key);
            
            // Find and clear the slot
            const slots = document.querySelectorAll('.piece-slot');
            slots.forEach(slot => {
                if (parseInt(slot.dataset.row) === row && parseInt(slot.dataset.col) === col) {
                    slot.classList.remove('filled');
                }
            });
        }
        
        pieceElement.classList.remove('placed', 'locked');
        pieceElement.style.position = 'relative';
        pieceElement.style.left = 'auto';
        pieceElement.style.top = 'auto';
        pieceElement.style.transform = 'scale(1)';
        pieceElement.style.opacity = '';
        
        // Move piece back to pieces area
        this.piecesArea.appendChild(pieceElement);
    }

    checkDropZone(clientX, clientY, pieceElement, correctRow, correctCol) {
        // Check if dragging over the puzzle board
        const boardRect = this.puzzleBoard.getBoundingClientRect();
        if (clientX >= boardRect.left && clientX <= boardRect.right &&
            clientY >= boardRect.top && clientY <= boardRect.bottom) {
            // Find the correct slot for this piece
            const correctSlot = document.querySelector(`.piece-slot[data-row="${correctRow}"][data-col="${correctCol}"]`);
            if (correctSlot) {
                const slotRect = correctSlot.getBoundingClientRect();
                const centerX = slotRect.left + slotRect.width / 2;
                const centerY = slotRect.top + slotRect.height / 2;
                const distance = Math.sqrt(
                    Math.pow(clientX - centerX, 2) + Math.pow(clientY - centerY, 2)
                );
                // Highlight if close to correct position
                if (distance < slotRect.width) {
                    correctSlot.classList.add('highlight');
                }
            }
        }
    }

    handleDrop(pieceElement, correctRow, correctCol, clientX, clientY) {
        const boardRect = this.puzzleBoard.getBoundingClientRect();
        
        // Check if dropped on the puzzle board
        if (clientX >= boardRect.left && clientX <= boardRect.right &&
            clientY >= boardRect.top && clientY <= boardRect.bottom) {
            
            // Find the correct slot for this piece
            const correctSlot = document.querySelector(`.piece-slot[data-row="${correctRow}"][data-col="${correctCol}"]`);
            const slotRect = correctSlot ? correctSlot.getBoundingClientRect() : null;
            
            // Check all slots to see if piece is dropped near any slot
            let nearestSlot = null;
            let minDistance = Infinity;
            const allSlots = document.querySelectorAll('.piece-slot:not(.filled)');
            
            allSlots.forEach(slot => {
                const rect = slot.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                const distance = Math.sqrt(
                    Math.pow(clientX - centerX, 2) + Math.pow(clientY - centerY, 2)
                );
                
                // Check if within snap distance (80% of piece size)
                const snapDistance = Math.min(rect.width, rect.height) * 0.8;
                if (distance < snapDistance && distance < minDistance) {
                    minDistance = distance;
                    nearestSlot = slot;
                }
            });
            
            if (nearestSlot) {
                // Snap to the nearest slot
                const slotRow = parseInt(nearestSlot.dataset.row);
                const slotCol = parseInt(nearestSlot.dataset.col);
                
                if (slotRow === correctRow && slotCol === correctCol) {
                    // Correct placement - lock it perfectly in the slot
                    this.placePieceCorrect(pieceElement, nearestSlot, correctRow, correctCol);
                } else {
                    // Wrong slot - snap to it but keep it movable
                    this.placePieceInSlot(pieceElement, nearestSlot, correctRow, correctCol);
                }
            } else {
                // Not near any slot - place it where dropped but keep it movable
                const relativeX = clientX - boardRect.left - (this.pieceSize.width / 2);
                const relativeY = clientY - boardRect.top - (this.pieceSize.height / 2);
                this.placePieceAnywhere(pieceElement, relativeX, relativeY, correctRow, correctCol);
            }
        } else {
            // Dropped outside board - snap back
            this.snapBack(pieceElement);
        }
        
        // Remove all highlights
        document.querySelectorAll('.piece-slot').forEach(slot => {
            slot.classList.remove('highlight');
        });
    }

    placePieceCorrect(pieceElement, slot, row, col) {
        // Remove from pieces area if it's there
        if (pieceElement.parentElement === this.piecesArea) {
            this.piecesArea.removeChild(pieceElement);
        }

        // Get exact slot position - use the slot's data attributes for precise positioning
        const slotRow = parseInt(slot.dataset.row);
        const slotCol = parseInt(slot.dataset.col);
        
        // Calculate exact position based on grid (same calculation as slot creation)
        const exactX = slotCol * this.pieceSize.width + 20; // 20px is padding
        const exactY = slotRow * this.pieceSize.height + 20;

        // Reset all styles to ensure perfect alignment
        pieceElement.style.willChange = '';
        pieceElement.style.margin = '0';
        pieceElement.style.padding = '0';
        pieceElement.style.boxSizing = 'border-box';
        
        // Set exact position and size to match slot perfectly
        // Both slot and piece use box-sizing: border-box, so sizes match exactly
        pieceElement.style.position = 'absolute';
        pieceElement.style.left = exactX + 'px';
        pieceElement.style.top = exactY + 'px';
        pieceElement.style.width = this.pieceSize.width + 'px';
        pieceElement.style.height = this.pieceSize.height + 'px';
        pieceElement.style.transform = 'none';
        pieceElement.style.zIndex = '10';
        pieceElement.style.transition = '';
        pieceElement.style.opacity = '1';
        pieceElement.style.borderRadius = '0';
        pieceElement.style.border = 'none';
        pieceElement.style.outline = '2px solid #4caf50';
        pieceElement.style.outlineOffset = '0';
        pieceElement.style.margin = '0';
        pieceElement.style.padding = '0';
        pieceElement.style.boxSizing = 'border-box';
        pieceElement.classList.add('placed', 'locked');
        pieceElement.classList.remove('dragging');

        // Ensure the image inside also fits perfectly
        const img = pieceElement.querySelector('img');
        if (img) {
            img.style.width = '100%';
            img.style.height = '100%';
            img.style.display = 'block';
            img.style.margin = '0';
            img.style.padding = '0';
        }

        // Append to board
        this.puzzleBoard.appendChild(pieceElement);

        slot.classList.add('filled');
        slot.classList.remove('highlight');

        this.placedPieces.set(`${row}-${col}`, true);
        this.checkWin();
    }

    placePieceInSlot(pieceElement, slot, correctRow, correctCol) {
        // Remove from pieces area if it's there
        if (pieceElement.parentElement === this.piecesArea) {
            this.piecesArea.removeChild(pieceElement);
        }

        // Get slot position
        const slotRow = parseInt(slot.dataset.row);
        const slotCol = parseInt(slot.dataset.col);
        
        // Calculate exact position based on grid
        const exactX = slotCol * this.pieceSize.width + 20;
        const exactY = slotRow * this.pieceSize.height + 20;

        // Reset all drag styles first
        pieceElement.style.willChange = '';
        pieceElement.style.margin = '0';
        
        // Set exact position and size to match slot perfectly
        pieceElement.style.position = 'absolute';
        pieceElement.style.left = exactX + 'px';
        pieceElement.style.top = exactY + 'px';
        pieceElement.style.width = this.pieceSize.width + 'px';
        pieceElement.style.height = this.pieceSize.height + 'px';
        pieceElement.style.transform = 'scale(1)';
        pieceElement.style.zIndex = '5';
        pieceElement.style.transition = '';
        pieceElement.style.opacity = '0.9';
        pieceElement.classList.remove('dragging', 'placed', 'locked');
        
        // Keep drag functionality - piece can still be moved

        // Append to board
        this.puzzleBoard.appendChild(pieceElement);
    }

    placePieceAnywhere(pieceElement, x, y, correctRow, correctCol) {
        // Remove from pieces area if it's there
        if (pieceElement.parentElement === this.piecesArea) {
            this.piecesArea.removeChild(pieceElement);
        }

        // Reset all drag styles first
        pieceElement.style.willChange = '';
        pieceElement.style.margin = '0';
        
        // Set position relative to board (where dropped) and maintain size
        pieceElement.style.position = 'absolute';
        pieceElement.style.left = Math.max(0, x) + 'px';
        pieceElement.style.top = Math.max(0, y) + 'px';
        pieceElement.style.width = this.pieceSize.width + 'px';
        pieceElement.style.height = this.pieceSize.height + 'px';
        pieceElement.style.transform = 'scale(1)';
        pieceElement.style.zIndex = '5';
        pieceElement.style.transition = '';
        pieceElement.style.opacity = '0.9';
        pieceElement.classList.remove('dragging', 'placed', 'locked');
        
        // Keep drag functionality - piece can still be moved
        // The drag listeners are already attached, so it remains movable

        // Append to board
        this.puzzleBoard.appendChild(pieceElement);
    }

    snapBack(pieceElement) {
        // Reset all styles
        pieceElement.style.position = 'relative';
        pieceElement.style.left = 'auto';
        pieceElement.style.top = 'auto';
        pieceElement.style.transform = 'scale(1)';
        pieceElement.style.zIndex = '';
        pieceElement.style.transition = '';
        pieceElement.style.margin = '';
        pieceElement.style.willChange = '';
        pieceElement.style.opacity = '';
        
        // Ensure piece is in pieces area
        if (pieceElement.parentElement !== this.piecesArea) {
            this.piecesArea.appendChild(pieceElement);
        }
    }

    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    updateTimer() {
        if (this.timeRemaining > 0) {
            this.timeRemaining--;
            this.timerDisplay.textContent = this.formatTime(this.timeRemaining);
            
            // Change color when time is running low
            if (this.timeRemaining <= 30) {
                this.timerDisplay.classList.add('timer-warning');
            }
            if (this.timeRemaining <= 10) {
                this.timerDisplay.classList.add('timer-danger');
            }
        } else {
            this.timeUp();
        }
    }

    startTimer() {
        this.timeRemaining = 600; // Reset to 10 minutes
        this.isTimerRunning = true;
        this.gameStartTime = Date.now(); // Record game start time
        this.timerDisplay.textContent = this.formatTime(this.timeRemaining);
        this.timerDisplay.classList.remove('timer-warning', 'timer-danger');
        
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
        }
        
        this.timerInterval = setInterval(() => {
            this.updateTimer();
        }, 1000);
    }

    stopTimer() {
        this.isTimerRunning = false;
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
    }

    timeUp() {
        this.stopTimer();
        alert('Time\'s up! The game has ended.');
        this.showMenu();
    }

    checkWin() {
        if (this.placedPieces.size === this.difficulty) {
            this.stopTimer();
            
            // Calculate completion time
            if (this.gameStartTime) {
                const elapsedMs = Date.now() - this.gameStartTime;
                this.completionTime = Math.floor(elapsedMs / 1000); // Convert to seconds
            }
            
            setTimeout(() => {
                this.displayWinMessage();
                this.saveGame();
                this.updateRecord();
            }, 300);
        }
    }
    
    displayWinMessage() {
        // Display completion time
        if (this.completionTime !== null) {
            this.completionTimeDisplay.textContent = this.formatTime(this.completionTime);
        }
        
        // Get and display best time for this difficulty
        const records = this.getRecords();
        const difficultyKey = this.difficulty.toString();
        const bestTime = records[difficultyKey];
        
        if (bestTime && bestTime.time !== null) {
            this.bestTimeDisplay.textContent = this.formatTime(bestTime.time);
            
            // Check if this is a new record
            if (this.completionTime !== null && (bestTime.time === null || this.completionTime < bestTime.time)) {
                this.recordStatus.textContent = '🎉 New Record! 🎉';
                this.recordStatus.className = 'record-status new-record';
            } else {
                const timeDiff = this.completionTime - bestTime.time;
                this.recordStatus.textContent = `You were ${this.formatTime(timeDiff)} slower than your best`;
                this.recordStatus.className = 'record-status';
            }
        } else {
            this.bestTimeDisplay.textContent = 'No record yet';
            if (this.completionTime !== null) {
                this.recordStatus.textContent = '🎉 First completion! 🎉';
                this.recordStatus.className = 'record-status new-record';
            }
        }
        
        this.winMessage.classList.remove('hidden');
    }

    startGame() {
        if (!this.image) {
            alert('Please upload an image first!');
            return;
        }

        // Double-check image is loaded
        if (!this.image.complete || this.image.naturalWidth === 0) {
            alert('Image is still loading. Please wait a moment and try again.');
            return;
        }

        this.difficulty = parseInt(this.difficultySelect.value);
        this.completionTime = null;
        this.gameStartTime = null;
        
        this.currentGame = {
            image: this.image.src,
            difficulty: this.difficulty,
            timestamp: Date.now()
        };

        this.generatePuzzlePieces();
        this.startTimer();
        this.showScreen('game-screen');
        this.gameTitle.textContent = `${this.difficulty} Piece Puzzle`;
    }

    resetGame() {
        if (confirm('Are you sure you want to reset the game?')) {
            this.stopTimer();
            this.placedPieces.clear();
            this.piecesArea.innerHTML = '';
            this.puzzleBoard.innerHTML = '';
            this.winMessage.classList.add('hidden');
            this.completionTime = null;
            this.generatePuzzlePieces();
            this.startTimer();
        }
    }

    showMenu() {
        this.stopTimer();
        this.displayRecords(); // Refresh records when returning to menu
        this.showScreen('menu-screen');
        this.winMessage.classList.add('hidden');
    }

    showPreviousGames() {
        this.loadPreviousGames();
        this.showScreen('previous-games-screen');
    }

    showRecordHistory() {
        this.loadRecordHistory();
        this.showScreen('record-history-screen');
    }

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }

    saveGame() {
        const games = this.getStoredGames();
        games.push({
            image: this.currentGame.image,
            difficulty: this.currentGame.difficulty,
            timestamp: this.currentGame.timestamp,
            completed: true,
            completionTime: this.completionTime
        });
        localStorage.setItem('jigsawGames', JSON.stringify(games));
    }
    
    getRecords() {
        const stored = localStorage.getItem('jigsawRecords');
        return stored ? JSON.parse(stored) : {};
    }
    
    getRecordHistory() {
        const stored = localStorage.getItem('jigsawRecordHistory');
        return stored ? JSON.parse(stored) : {};
    }
    
    updateRecord() {
        if (this.completionTime === null) return;
        
        const records = this.getRecords();
        const recordHistory = this.getRecordHistory();
        const difficultyKey = this.difficulty.toString();
        const currentRecord = records[difficultyKey];
        
        // Check if this is a new record (faster or no record exists)
        const isNewRecord = !currentRecord || currentRecord.time === null || this.completionTime < currentRecord.time;
        
        if (isNewRecord) {
            // Initialize history array if it doesn't exist
            if (!recordHistory[difficultyKey]) {
                recordHistory[difficultyKey] = [];
            }
            
            // If there was a previous record, save it to history before updating
            if (currentRecord && currentRecord.time !== null) {
                recordHistory[difficultyKey].push({
                    time: currentRecord.time,
                    timestamp: currentRecord.timestamp
                });
            }
            
            // Update current record
            records[difficultyKey] = {
                time: this.completionTime,
                timestamp: Date.now()
            };
            
            // Save current record to history as well
            recordHistory[difficultyKey].push({
                time: this.completionTime,
                timestamp: Date.now()
            });
            
            // Save both current records and history
            localStorage.setItem('jigsawRecords', JSON.stringify(records));
            localStorage.setItem('jigsawRecordHistory', JSON.stringify(recordHistory));
            this.displayRecords(); // Refresh display
        }
    }
    
    loadRecords() {
        // This can be used to load records if needed on init
        this.displayRecords();
    }
    
    displayRecords() {
        if (!this.recordsDisplay) return;
        
        const records = this.getRecords();
        const difficulties = ['25', '50', '75', '100'];
        
        this.recordsDisplay.innerHTML = '';
        
        if (Object.keys(records).length === 0) {
            this.recordsDisplay.innerHTML = '<p class="no-records">No records yet. Complete a puzzle to set a record!</p>';
            return;
        }
        
        difficulties.forEach(diff => {
            const record = records[diff];
            const recordItem = document.createElement('div');
            recordItem.className = 'record-item';
            
            const difficultyLabel = document.createElement('span');
            difficultyLabel.className = 'record-difficulty';
            difficultyLabel.textContent = `${diff} Pieces:`;
            
            const timeLabel = document.createElement('span');
            timeLabel.className = 'record-time';
            if (record && record.time !== null) {
                timeLabel.textContent = this.formatTime(record.time);
            } else {
                timeLabel.textContent = '--:--';
                timeLabel.style.color = '#999';
            }
            
            recordItem.appendChild(difficultyLabel);
            recordItem.appendChild(timeLabel);
            this.recordsDisplay.appendChild(recordItem);
        });
    }
    
    loadRecordHistory() {
        if (!this.recordHistoryList) return;
        
        const recordHistory = this.getRecordHistory();
        const difficulties = ['25', '50', '75', '100'];
        
        this.recordHistoryList.innerHTML = '';
        
        // Check if there's any history
        let hasHistory = false;
        difficulties.forEach(diff => {
            if (recordHistory[diff] && recordHistory[diff].length > 0) {
                hasHistory = true;
            }
        });
        
        if (!hasHistory) {
            this.recordHistoryList.innerHTML = '<div class="empty-state">No record history yet. Break some records to see your progress!</div>';
            return;
        }
        
        difficulties.forEach(diff => {
            const history = recordHistory[diff];
            if (!history || history.length === 0) return;
            
            // Create section for this difficulty
            const difficultySection = document.createElement('div');
            difficultySection.className = 'history-difficulty-section';
            
            const difficultyTitle = document.createElement('h2');
            difficultyTitle.className = 'history-difficulty-title';
            difficultyTitle.textContent = `${diff} Pieces`;
            difficultySection.appendChild(difficultyTitle);
            
            // Sort history by timestamp (newest first)
            const sortedHistory = [...history].sort((a, b) => b.timestamp - a.timestamp);
            
            sortedHistory.forEach((record, index) => {
                const historyItem = document.createElement('div');
                historyItem.className = 'history-item';
                
                // Add badge for current record (most recent)
                if (index === 0) {
                    historyItem.classList.add('current-record');
                }
                
                const rankBadge = document.createElement('span');
                rankBadge.className = 'history-rank';
                if (index === 0) {
                    rankBadge.textContent = '🏆';
                    rankBadge.title = 'Current Best';
                } else {
                    rankBadge.textContent = `#${index + 1}`;
                }
                
                const timeInfo = document.createElement('div');
                timeInfo.className = 'history-time-info';
                
                const timeLabel = document.createElement('span');
                timeLabel.className = 'history-time';
                timeLabel.textContent = this.formatTime(record.time);
                
                const dateLabel = document.createElement('span');
                dateLabel.className = 'history-date';
                dateLabel.textContent = new Date(record.timestamp).toLocaleString();
                
                timeInfo.appendChild(timeLabel);
                timeInfo.appendChild(dateLabel);
                
                historyItem.appendChild(rankBadge);
                historyItem.appendChild(timeInfo);
                
                difficultySection.appendChild(historyItem);
            });
            
            this.recordHistoryList.appendChild(difficultySection);
        });
    }

    getStoredGames() {
        const stored = localStorage.getItem('jigsawGames');
        return stored ? JSON.parse(stored) : [];
    }

    loadPreviousGames() {
        const games = this.getStoredGames();
        this.previousGamesList.innerHTML = '';

        if (games.length === 0) {
            this.previousGamesList.innerHTML = '<div class="empty-state">No previous games found</div>';
            return;
        }

        games.reverse().forEach((game, index) => {
            const gameItem = document.createElement('div');
            gameItem.className = 'game-item';
            
            const thumbnail = document.createElement('div');
            thumbnail.className = 'game-item-thumbnail';
            const img = document.createElement('img');
            img.src = game.image;
            thumbnail.appendChild(img);

            const info = document.createElement('div');
            info.className = 'game-item-info';
            const title = document.createElement('h3');
            title.textContent = `${game.difficulty} Piece Puzzle`;
            const date = document.createElement('p');
            date.textContent = new Date(game.timestamp).toLocaleString();
            info.appendChild(title);
            info.appendChild(date);

            gameItem.appendChild(thumbnail);
            gameItem.appendChild(info);

            gameItem.addEventListener('click', () => {
                this.loadGame(game);
            });

            this.previousGamesList.appendChild(gameItem);
        });
    }

    loadGame(game) {
        // Load the game image
        const img = new Image();
        img.onload = () => {
            this.image = img;
            this.imagePreview.innerHTML = `<img src="${game.image}" alt="Preview">`;
            this.imagePreview.style.display = 'block';
            this.difficultySelect.value = game.difficulty;
            this.showMenu();
        };
        img.src = game.image;
    }
}

// Windows OS Detection
function detectOS() {
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;
    const platform = navigator.platform || '';
    
    // Check for Windows
    if (/Win/.test(platform) || /Windows/.test(userAgent) || /Win64/.test(platform) || /Win32/.test(platform)) {
        return 'Windows';
    }
    
    // Other OS detection
    if (/Mac/.test(platform) || /Macintosh/.test(userAgent)) {
        return 'Mac';
    }
    if (/Linux/.test(platform) || /Linux/.test(userAgent)) {
        return 'Linux';
    }
    if (/Android/.test(userAgent)) {
        return 'Android';
    }
    if (/iPhone|iPad|iPod/.test(userAgent) && !window.MSStream) {
        return 'iOS';
    }
    
    return 'Unknown';
}

// Check if Windows before initializing
document.addEventListener('DOMContentLoaded', () => {
    const detectedOS = detectOS();
    const osDisplay = document.getElementById('detected-os');
    const windowsOnlyMessage = document.getElementById('windows-only-message');
    const menuScreen = document.getElementById('menu-screen');
    
    if (osDisplay) {
        osDisplay.textContent = detectedOS;
    }
    
    if (detectedOS !== 'Windows') {
        // Show Windows only message, hide game
        if (windowsOnlyMessage) {
            windowsOnlyMessage.classList.remove('hidden');
        }
        if (menuScreen) {
            menuScreen.classList.remove('active');
            menuScreen.style.display = 'none';
        }
    } else {
        // Windows detected - initialize game
        if (windowsOnlyMessage) {
            windowsOnlyMessage.classList.add('hidden');
        }
        if (menuScreen) {
            menuScreen.classList.add('active');
        }
        new JigsawPuzzle();
    }
});

