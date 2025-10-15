// Using Luxon for timezone conversion
const DateTime = luxon.DateTime;

// DOM Elements
const form = document.getElementById('converterForm');
const eventNameInput = document.getElementById('eventName');
const eventDateInput = document.getElementById('eventDate');
const eventTimeInput = document.getElementById('eventTime');
const sourceTimezoneSelect = document.getElementById('sourceTimezone');
const myTimezoneSelect = document.getElementById('myTimezone');
const errorMessage = document.getElementById('errorMessage');
const sourceTimeDisplay = document.getElementById('sourceTimeDisplay');
const myTimeDisplay = document.getElementById('myTimeDisplay');
const sourceTimezoneBadge = document.getElementById('sourceTimezoneBadge');
const myTimezoneBadge = document.getElementById('myTimezoneBadge');
const timeDifference = document.getElementById('timeDifference');
const addToCalendarBtn = document.getElementById('addToCalendarBtn');

// State
let convertedDateTime = null;
let sourceDateTime = null;

// Timezone abbreviation mapping
const timezoneAbbreviations = {
    'Europe/London': 'BST/GMT',
    'America/New_York': 'EST/EDT',
    'America/Chicago': 'CST/CDT',
    'America/Los_Angeles': 'PST/PDT',
    'Asia/Kolkata': 'IST',
    'Asia/Tokyo': 'JST',
    'Australia/Sydney': 'AEST/AEDT',
    'Europe/Paris': 'CET/CEST',
    'Asia/Dubai': 'GST',
    'Asia/Singapore': 'SGT'
};

// Initialize
function init() {
    // Set minimum date to today
    const today = DateTime.now().toISODate();
    eventDateInput.setAttribute('min', today);
    eventDateInput.value = today;

    // Add event listeners
    eventNameInput.addEventListener('input', validateAndConvert);
    eventDateInput.addEventListener('change', validateAndConvert);
    eventTimeInput.addEventListener('change', validateAndConvert);
    sourceTimezoneSelect.addEventListener('change', validateAndConvert);
    myTimezoneSelect.addEventListener('change', validateAndConvert);
    addToCalendarBtn.addEventListener('click', addToGoogleCalendar);

    // Prevent form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
    });
}

// Validate and convert timezone
function validateAndConvert() {
    clearError();

    // Check if all required fields are filled
    if (!eventNameInput.value.trim() || 
        !eventDateInput.value || 
        !eventTimeInput.value || 
        !sourceTimezoneSelect.value || 
        !myTimezoneSelect.value) {
        resetDisplay();
        return;
    }

    try {
        // Parse the input date and time in the source timezone
        const dateTimeString = `${eventDateInput.value}T${eventTimeInput.value}`;
        sourceDateTime = DateTime.fromISO(dateTimeString, { 
            zone: sourceTimezoneSelect.value 
        });

        // Validate date
        if (!sourceDateTime.isValid) {
            throw new Error('Invalid date or time. Please check your input.');
        }

        // Check if date is in the past
        const now = DateTime.now().setZone(sourceTimezoneSelect.value);
        if (sourceDateTime < now.minus({ minutes: 5 })) {
            showWarning('Warning: This date/time is in the past.');
        }

        // Convert to target timezone
        convertedDateTime = sourceDateTime.setZone(myTimezoneSelect.value);

        // Update display
        updateDisplay();
        addToCalendarBtn.disabled = false;

    } catch (error) {
        showError(error.message);
        resetDisplay();
        addToCalendarBtn.disabled = true;
    }
}

// Update display with converted times
function updateDisplay() {
    // Format source time
    const sourceTimeFormatted = sourceDateTime.toLocaleString(DateTime.DATETIME_MED);
    sourceTimeDisplay.querySelector('.time-value').textContent = 
        sourceDateTime.toFormat('EEE, dd MMM yyyy, hh:mm a');
    
    // Get timezone abbreviation
    const sourceOffset = sourceDateTime.toFormat('ZZ');
    const sourceAbbr = timezoneAbbreviations[sourceTimezoneSelect.value] || 
                       sourceDateTime.toFormat('ZZZZ');
    sourceTimezoneBadge.textContent = `${sourceAbbr} (${sourceOffset})`;

    // Format target time
    myTimeDisplay.querySelector('.time-value').textContent = 
        convertedDateTime.toFormat('EEE, dd MMM yyyy, hh:mm a');
    
    const myOffset = convertedDateTime.toFormat('ZZ');
    const myAbbr = timezoneAbbreviations[myTimezoneSelect.value] || 
                   convertedDateTime.toFormat('ZZZZ');
    myTimezoneBadge.textContent = `${myAbbr} (${myOffset})`;

    // Calculate and display time difference
    const diff = convertedDateTime.offset - sourceDateTime.offset;
    const hours = Math.floor(Math.abs(diff) / 60);
    const minutes = Math.abs(diff) % 60;
    
    let diffText = '';
    if (diff > 0) {
        diffText = `Your time is ${hours}h ${minutes}m ahead`;
    } else if (diff < 0) {
        diffText = `Your time is ${hours}h ${minutes}m behind`;
    } else {
        diffText = 'Same timezone';
    }
    
    timeDifference.textContent = diffText;
    timeDifference.classList.add('show');
}

// Reset display to default state
function resetDisplay() {
    sourceTimeDisplay.querySelector('.time-value').textContent = '--';
    myTimeDisplay.querySelector('.time-value').textContent = '--';
    sourceTimezoneBadge.textContent = '---';
    myTimezoneBadge.textContent = 'IST';
    timeDifference.classList.remove('show');
    addToCalendarBtn.disabled = true;
}

// Show error message
function showError(message) {
    errorMessage.textContent = `❌ ${message}`;
    errorMessage.classList.add('show');
    errorMessage.style.background = '#fee2e2';
    errorMessage.style.borderColor = '#fecaca';
    errorMessage.style.color = '#991b1b';
}

// Show warning message
function showWarning(message) {
    errorMessage.textContent = `⚠️ ${message}`;
    errorMessage.classList.add('show');
    errorMessage.style.background = '#fef3c7';
    errorMessage.style.borderColor = '#fde68a';
    errorMessage.style.color = '#92400e';
}

// Clear error message
function clearError() {
    errorMessage.classList.remove('show');
}

// Add to Google Calendar
function addToGoogleCalendar() {
    if (!convertedDateTime || !sourceDateTime) {
        showError('Please fill in all fields to add to calendar.');
        return;
    }

    try {
        const eventName = encodeURIComponent(eventNameInput.value.trim());
        
        // Format dates for Google Calendar (in ISO format with timezone)
        // Google Calendar expects the date in the format: YYYYMMDDTHHmmssZ or YYYYMMDDTHHmmss
        const startDateTime = convertedDateTime.toISO();
        const endDateTime = convertedDateTime.plus({ hours: 1 }).toISO();
        
        // Create detailed description with both timezones
        const sourceAbbr = timezoneAbbreviations[sourceTimezoneSelect.value] || 
                          sourceDateTime.toFormat('ZZZZ');
        const myAbbr = timezoneAbbreviations[myTimezoneSelect.value] || 
                      convertedDateTime.toFormat('ZZZZ');
        
        const description = encodeURIComponent(
            `Meeting Time: ${sourceDateTime.toFormat('dd MMM yyyy, hh:mm a')} ${sourceAbbr}\n` +
            `Your Time: ${convertedDateTime.toFormat('dd MMM yyyy, hh:mm a')} ${myAbbr}\n\n` +
            `Converted using Timezone Converter`
        );

        // Build Google Calendar URL
        // Using dates parameter for better mobile/desktop compatibility
        const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE` +
            `&text=${eventName}` +
            `&dates=${convertedDateTime.toFormat("yyyyMMdd'T'HHmmss")}/${convertedDateTime.plus({ hours: 1 }).toFormat("yyyyMMdd'T'HHmmss")}` +
            `&details=${description}` +
            `&ctz=${myTimezoneSelect.value}`;

        // Detect if mobile or desktop
        const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
        
        if (isMobile) {
            // On mobile, try to open the Google Calendar app
            // If app is not available, it will fall back to web
            window.location.href = calendarUrl;
        } else {
            // On desktop, open in new tab
            window.open(calendarUrl, '_blank', 'noopener,noreferrer');
        }

        // Show success message
        showSuccess('Opening Google Calendar... Please complete the event creation there.');

    } catch (error) {
        showError('Failed to open Google Calendar. Please try again.');
        console.error('Calendar error:', error);
    }
}

// Show success message
function showSuccess(message) {
    errorMessage.textContent = `✅ ${message}`;
    errorMessage.classList.add('show');
    errorMessage.style.background = '#d1fae5';
    errorMessage.style.borderColor = '#a7f3d0';
    errorMessage.style.color = '#065f46';

    // Auto-hide after 5 seconds
    setTimeout(() => {
        errorMessage.classList.remove('show');
    }, 5000);
}

// Handle timezone changes in URL (optional feature for sharing links)
function handleURLParameters() {
    const urlParams = new URLSearchParams(window.location.search);
    
    if (urlParams.has('source')) {
        sourceTimezoneSelect.value = urlParams.get('source');
    }
    
    if (urlParams.has('target')) {
        myTimezoneSelect.value = urlParams.get('target');
    }
}

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    init();
    handleURLParameters();
});

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Enter to add to calendar
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        if (!addToCalendarBtn.disabled) {
            addToCalendarBtn.click();
        }
    }
});

// Export functions for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        validateAndConvert,
        addToGoogleCalendar
    };
}
