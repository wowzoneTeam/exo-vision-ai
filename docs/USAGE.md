# Usage Guide

Complete guide to using ExoVision AI for exoplanet classification.

## Table of Contents
1. [Getting Started](#getting-started)
2. [Single Classification](#single-classification)
3. [Batch Processing](#batch-processing)
4. [Understanding Results](#understanding-results)
5. [NASA Image Gallery](#nasa-image-gallery)
6. [Language Selection](#language-selection)
7. [Tips & Best Practices](#tips--best-practices)

---

## Getting Started

### Accessing the Application

1. **Open your browser** and navigate to:
   - Local: http://localhost:3000
   - Production: https://exovision.example.com

2. **Check System Status**
   - The home page displays live metrics
   - A yellow banner indicates **Demo Mode** (simulated predictions)
   - No banner means the production model is loaded

### Navigation

Use the top navigation bar to access:
- **Home**: Overview and live metrics
- **Classify**: Single exoplanet classification
- **Batch**: Bulk CSV processing
- **Gallery**: NASA image browser
- **About**: Project information

---

## Single Classification

### Step 1: Navigate to Classify Page

Click **"Classify"** in the navigation or **"Start Classifying"** on the home page.

### Step 2: Enter Stellar and Planetary Parameters

Fill in the required fields:

#### Required Parameters

| Parameter | Description | Example | Units |
|-----------|-------------|---------|-------|
| **Orbital Period** | Time for one orbit | 10.5 | days |
| **Planet Radius** | Size relative to Earth | 1.2 | Earth radii |
| **Star Radius** | Size relative to Sun | 0.9 | Solar radii |
| **Star Mass** | Mass relative to Sun | 0.95 | Solar masses |
| **Star Temperature** | Effective temperature | 5600 | Kelvin |
| **Equilibrium Temp** | Planet's equilibrium temp | 800 | Kelvin |

#### Optional Parameters

| Parameter | Description | Range |
|-----------|-------------|-------|
| **Transit Depth** | Light curve depth | 0 - 1 |
| **Transit Duration** | Transit time | > 0 hours |
| **Impact Parameter** | Orbital geometry | 0 - 1 |

### Step 3: Submit for Classification

Click the **"Classify"** button. The system will:
1. Validate your inputs
2. Send data to the backend
3. Display results in 1-2 seconds

### Step 4: Review Results

The results panel shows:

1. **Primary Classification**
   - Large label: CONFIRMED, CANDIDATE, or FALSE POSITIVE

2. **Probability Distribution**
   - Bar chart showing confidence for each class
   - Percentages add up to 100%

3. **Feature Importance**
   - Top features influencing the prediction
   - Helps understand the model's reasoning

### Example Workflow

```
Input:
- Orbital Period: 10.5 days
- Planet Radius: 1.2 Earth radii
- Star Radius: 0.9 solar radii
- Star Mass: 0.95 solar masses
- Star Temp: 5600 K
- Eq Temp: 800 K

Result:
- Label: CONFIRMED
- Probabilities:
  • CONFIRMED: 81%
  • CANDIDATE: 15%
  • FALSE POSITIVE: 4%

Top Features:
1. Orbital Period: 28%
2. Transit Depth: 22%
3. Planet Radius: 18%
```

---

## Batch Processing

Process hundreds or thousands of candidates at once.

### Step 1: Prepare Your CSV File

Create a CSV file with the following columns:

```csv
orbital_period,planet_radius,star_radius,star_mass,star_teff,eq_temp,transit_depth,transit_duration,impact_param
10.5,1.2,0.9,0.95,5600,800,0.0025,2.1,0.3
15.2,2.1,1.1,1.05,5800,1000,0.003,2.5,0.4
8.3,0.8,0.85,0.9,5400,600,0.002,1.8,0.25
```

**Requirements**:
- First row must be column headers
- All required features must be present
- Optional features can be omitted or set to 0
- Numeric values only (no strings)
- Comma-separated (no semicolons or tabs)

### Step 2: Upload the File

1. Navigate to the **Batch** page
2. **Drag and drop** your CSV file, or **click** to browse
3. File name appears when selected
4. Click **"Upload CSV"** to process

### Step 3: Review Results

The results section displays:

#### Summary Statistics
- **Total Rows**: Number of candidates processed
- **Class Distribution**: Count per classification
- **Error Count**: Failed predictions (if any)

#### Results Table
- Shows first 100 results
- Columns: Row, Label, Probabilities for each class
- Sortable and scrollable

### Step 4: Export Results

Click **"Export Results"** to download a CSV file:

```csv
Row Index,Label,CONFIRMED,CANDIDATE,FALSE POSITIVE
0,CONFIRMED,0.8100,0.1500,0.0400
1,CANDIDATE,0.3500,0.5500,0.1000
2,FALSE POSITIVE,0.0800,0.1200,0.8000
```

### Tips for Batch Processing

- **File Size**: Recommended < 10,000 rows for optimal performance
- **Processing Time**: ~100ms per row
- **Memory**: Large files process in chunks
- **Errors**: Check CSV format if processing fails

---

## Understanding Results

### Classification Labels

#### CONFIRMED
- High confidence exoplanet detection
- Multiple validation criteria met
- Suitable for further study

#### CANDIDATE
- Potential exoplanet requiring validation
- Ambiguous signal characteristics
- Needs additional observation

#### FALSE POSITIVE
- Likely not an exoplanet
- Signal caused by other phenomena
- Instrumental or stellar artifacts

### Probability Interpretation

| Confidence | Interpretation | Action |
|------------|----------------|--------|
| > 80% | Very High | Strong evidence |
| 60-80% | High | Good candidate |
| 40-60% | Moderate | Requires validation |
| < 40% | Low | Likely not the predicted class |

### Feature Importance

Indicates which parameters most influenced the prediction:

- **High Importance** (> 20%): Critical factor
- **Medium Importance** (10-20%): Contributing factor
- **Low Importance** (< 10%): Minor factor

**Example**:
```
1. Orbital Period: 28% - Primary factor
2. Transit Depth: 22% - Strong contributor
3. Planet Radius: 18% - Moderate contributor
```

---

## NASA Image Gallery

Explore stunning space imagery from NASA's archives.

### Searching Images

1. Navigate to the **Gallery** page
2. Enter search terms (e.g., "exoplanet", "kepler", "nebula")
3. Press Enter or click the search icon
4. Browse results in a grid layout

### Image Details

Each image shows:
- High-quality thumbnail
- Title
- Brief description
- Hover to zoom

### Search Tips

- Use specific mission names: "Kepler", "TESS", "Hubble"
- Try scientific terms: "transit", "light curve", "habitable zone"
- Combine words: "exoplanet habitable"

---

## Language Selection

ExoVision AI supports English and Arabic with full RTL support.

### Switching Languages

1. Click the **globe icon** in the navigation bar
2. Select your language:
   - 🇬🇧 English
   - 🇸🇦 العربية (Arabic)

### What Changes

- All text translates
- Layout mirrors for Arabic (RTL)
- Numbers and units remain standard
- Icons and images stay consistent

### Language Persistence

Your language preference is saved locally and persists across sessions.

---

## Tips & Best Practices

### For Accurate Classifications

1. **Complete Data**
   - Provide all required parameters
   - Include optional parameters when available
   - Use validated source data

2. **Realistic Values**
   - Check units carefully (days, K, Earth/Solar radii)
   - Verify values are positive
   - Use scientific notation if needed

3. **Multiple Runs**
   - Try slight variations to test sensitivity
   - Compare results for similar candidates
   - Look for consistent patterns

### For Batch Processing

1. **Data Quality**
   - Clean your data before upload
   - Remove header rows except the first
   - Ensure consistent formatting

2. **File Organization**
   - Name files descriptively (e.g., "kepler_candidates_2024.csv")
   - Keep backups of original data
   - Document sources and dates

3. **Result Analysis**
   - Export results immediately
   - Cross-reference with source data
   - Flag high-confidence candidates

### Performance Tips

1. **Browser**
   - Use modern browsers (Chrome, Firefox, Safari, Edge)
   - Enable JavaScript
   - Allow sufficient memory for large files

2. **Network**
   - Stable internet connection
   - Avoid uploading very large files on slow connections
   - Use batch processing during off-peak hours

3. **System**
   - Close unnecessary tabs
   - Clear browser cache if experiencing issues
   - Update browser to latest version

---

## Troubleshooting

### Classification Fails

**Issue**: Error message when submitting
**Solution**:
- Check all required fields are filled
- Verify numeric values are positive
- Ensure no special characters in inputs

### Batch Upload Fails

**Issue**: CSV file rejected
**Solution**:
- Verify file extension is .csv
- Check column headers match exactly
- Remove empty rows
- Use UTF-8 encoding

### Results Don't Load

**Issue**: Spinning loader never finishes
**Solution**:
- Refresh the page
- Check browser console for errors
- Verify backend is running
- Try a smaller file

### Demo Mode Active

**Issue**: Yellow banner showing demo mode
**Solution**:
- This is normal if model files aren't loaded
- Demo predictions are for testing only
- Contact admin to load production model

---

## Getting Help

1. **Documentation**: Read this guide and API docs
2. **About Page**: Project information and team contacts
3. **GitHub**: Open an issue for bugs
4. **Community**: Join discussions and share findings

---

**Happy Exoplanet Hunting!** 🚀🪐

---

**Last Updated**: 2025-10-03
