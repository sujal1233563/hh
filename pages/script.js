// Basic JavaScript functionality
const API_BASE = '/api';
let currentUser = null;

// Login functionality
document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const token = document.getElementById('token').value;
    
    // Simple authentication
    if (username === 'admin' && password === 'admin123' && token === 'VishalRavan') {
        currentUser = { username: 'admin', batches: ['all'] };
        showDashboard();
    } else {
        alert('Invalid credentials');
    }
});

function showDashboard() {
    document.getElementById('loginSection').classList.add('hidden');
    document.getElementById('dashboard').classList.remove('hidden');
    loadBatches();
}

function loadBatches() {
    // This would load batches from API in real implementation
    const batches = [
        { name: 'Mathematics Batch', videos: 10, pdfs: 5 },
        { name: 'English Batch', videos: 8, pdfs: 3 }
    ];
    
    const batchList = document.getElementById('batchList');
    batchList.innerHTML = batches.map(batch => 
        `<button class="btn btn-primary" style="width:100%;margin:5px 0;" onclick="showBatch('${batch.name}')">
            ${batch.name} (${batch.videos}v • ${batch.pdfs}p)
        </button>`
    ).join('');
}

function showBatch(batchName) {
    document.getElementById('welcomeMessage').classList.add('hidden');
    document.getElementById('batchContent').classList.remove('hidden');
    document.getElementById('batchTitle').textContent = batchName;
    
    // Show sample materials
    document.getElementById('videosList').innerHTML = `
        <div class="material-item">
            <div class="material-header">
                <div class="material-title">Sample Video</div>
                <span>VIDEO</span>
            </div>
            <div class="material-actions">
                <button class="btn btn-success" onclick="openVideoPlayer('https://example.com/video.m3u8', 'Sample Video')">Play</button>
            </div>
        </div>
    `;
    
    document.getElementById('pdfsList').innerHTML = `
        <div class="material-item">
            <div class="material-header">
                <div class="material-title">Sample PDF</div>
                <span>PDF</span>
            </div>
            <div class="material-actions">
                <button class="btn btn-info" onclick="openPdfViewer('https://example.com/doc.pdf', 'Sample PDF')">View</button>
            </div>
        </div>
    `;
}

function openVideoPlayer(url, name) {
    const encodedUrl = encodeURIComponent(url);
    const encodedName = encodeURIComponent(name);
    document.getElementById('videoPlayerFrame').src = `video-player.html?url=${encodedUrl}&name=${encodedName}`;
    document.getElementById('videoPlayerModal').classList.remove('hidden');
}

function openPdfViewer(url, name) {
    const encodedUrl = encodeURIComponent(url);
    const encodedName = encodeURIComponent(name);
    document.getElementById('pdfViewerFrame').src = `pdf-viewer.html?url=${encodedUrl}&name=${encodedName}`;
    document.getElementById('pdfViewerModal').classList.remove('hidden');
}

function closeVideoPlayer() {
    document.getElementById('videoPlayerFrame').src = '';
    document.getElementById('videoPlayerModal').classList.add('hidden');
}

function closePdfViewer() {
    document.getElementById('pdfViewerFrame').src = '';
    document.getElementById('pdfViewerModal').classList.add('hidden');
}

function showTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(tabName + 'Tab').classList.add('active');
    event.target.classList.add('active');
}

function logout() {
    currentUser = null;
    document.getElementById('dashboard').classList.add('hidden');
    document.getElementById('loginSection').classList.remove('hidden');
    document.getElementById('loginForm').reset();
}

// Close modals when clicking outside
window.addEventListener('click', (e) => {
    if (e.target.id === 'videoPlayerModal') closeVideoPlayer();
    if (e.target.id === 'pdfViewerModal') closePdfViewer();
});