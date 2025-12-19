
const ipInput = document.getElementById('ip');
const lookupBtn = document.getElementById('btn');
const errorDisplay = document.getElementById('error');
const resultWrapper = document.getElementById('resultWrapper');
const resultHeader = document.getElementById('resultHeader');
const resultContent = document.getElementById('resultContent');
const toggleBtn = document.getElementById('toggleBtn');
const toggleIcon = toggleBtn.querySelector('.toggle-icon');
const loading = document.getElementById('loading');

let isExpanded = true;
let lastRequestTime = 0;

resultWrapper.style.display = 'none';

ipInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') lookupBtn.click();
});

lookupBtn.addEventListener('click', async () => {
    const now = Date.now();
    if (now - lastRequestTime < 1500) return;
    lastRequestTime = now;
    
    const ip = ipInput.value.trim();
    
    errorDisplay.textContent = '';
    errorDisplay.classList.remove('show');
    resultWrapper.style.display = 'none';
    
    if (!ip) {
        showError('Please enter an IP address');
        return;
    }
    
    if (!isValidIP(ip)) {
        showError('Please enter a valid IP address');
        return;
    }
    
    loading.classList.add('active');
    
    try {
        const response = await fetch(`https://ipapi.co/${ip}/json/`);
        
        if (!response.ok) throw new Error('Network response was not ok');
        
        const data = await response.json();
        
        if (data.error) {
            showError(data.reason || 'Invalid IP address');
            return;
        }
        
        displayResults(data);
    } catch (err) {
        showError('Failed to fetch IP information. Please try again.');
        console.error('Fetch error:', err);
    } finally {
        loading.classList.remove('active');
    }
});

function isValidIP(ip) {
    const ipv4Pattern = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
    const ipv6Pattern = /^([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$/;
    return ipv4Pattern.test(ip) || ipv6Pattern.test(ip) || ip === 'localhost';
}

function showError(message) {
    errorDisplay.textContent = message;
    errorDisplay.classList.add('show');
}

function displayResults(data) {
    resultContent.innerHTML = `
        <div class="info-card">
            <span class="info-label">IP Address</span>
            <span class="info-value">${data.ip || 'N/A'}</span>
        </div>
        <div class="info-card">
            <span class="info-label">City</span>
            <span class="info-value">${data.city || 'N/A'}</span>
        </div>
        <div class="info-card">
            <span class="info-label">Region</span>
            <span class="info-value">${data.region || 'N/A'}</span>
        </div>
        <div class="info-card">
            <span class="info-label">Country</span>
            <span class="info-value">${data.country_name || 'N/A'}</span>
        </div>
        <div class="info-card">
            <span class="info-label">ISP</span>
            <span class="info-value">${(data.org || 'N/A').split(' ').slice(0, 3).join(' ')}</span>
        </div>
        <div class="info-card">
            <span class="info-label">ASN</span>
            <span class="info-value">${data.asn || 'N/A'}</span>
        </div>
        <div class="info-card">
            <span class="info-label">Timezone</span>
            <span class="info-value">${data.timezone || 'N/A'}</span>
        </div>
        <div class="info-card">
            <span class="info-label">Postal Code</span>
            <span class="info-value">${data.postal || 'N/A'}</span>
        </div>
    `;
    
    resultWrapper.style.display = 'block';
    isExpanded = true;
    resultContent.classList.add('expanded');
    toggleIcon.classList.remove('collapsed');
}

resultHeader.addEventListener('click', () => {
    isExpanded = !isExpanded;
    
    if (isExpanded) {
        resultContent.classList.add('expanded');
        toggleIcon.classList.remove('collapsed');
    } else {
        resultContent.classList.remove('expanded');
        toggleIcon.classList.add('collapsed');
    }
});