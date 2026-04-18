# Web UI Guide

The LM Studio Benchmark Web UI provides an intuitive, graphical interface for running benchmarks and analyzing results. This guide will walk you through every feature of the web interface.

## Getting Started with the Web UI

### Launching the Web Interface

1. **Start the UI Server**:
   ```bash
   cd ui-server
   npm start
   ```

2. **Open Your Browser**: Navigate to **http://localhost:3000/dashboard3/**

3. **Verify Connection**: You should see the dashboard with available models and test options

### What You'll See

The web interface is divided into several main sections:

```
[Header: LM Studio Benchmark Dashboard]
|
|-- Benchmark Controls Section
|   |-- Model Selection
|   |-- Test Selection
|   |-- Temperature Slider
|   |-- Parallel Execution Toggle
|   |-- Action Buttons
|
|-- Status Section (appears during execution)
|   |-- Progress Indicators
|   |-- Live Output
|   |-- Success/Error Messages
|
|-- Results Section
|   |-- Model Comparison Table
|   |-- Score Breakdowns
|   |-- Preview Buttons
|
|-- Preview Section
|   |-- Interactive HTML Preview
|   |-- Generated Content Display
```

## Benchmark Controls Section

This is where you configure and start your benchmarks.

### Model Selection

**What it looks like**: A dropdown menu labeled "Model"

**How to use it**:
1. Click the dropdown to see available models
2. Select your desired model from LM Studio
3. If no models appear, ensure LM Studio is running with a model loaded

**Options available**:
- **Auto-select first available**: Default option, uses the first model found
- **Specific models**: All models currently loaded in LM Studio

**Pro Tip**: If you don't see your model, click the "Refresh" button or check LM Studio connection.

### Test Selection

**What it looks like**: A multi-select dropdown with checkboxes

**Available tests**:
- [x] **Media Dashboard** - Media management interface
- [x] **Browser Game** - Snake game implementation  
- [x] **Blog Page** - Article page with typography
- [x] **Fashion Landing** - Fashion brand landing page
- [x] **Web OS** - Desktop simulation

**How to use it**:
1. Click the dropdown to expand the test list
2. Check/uncheck tests to include or exclude them
3. Click outside to close the dropdown
4. Selected tests show as highlighted badges

**Common selections**:
- **Quick Test**: Select just "Media Dashboard"
- **Standard Suite**: Select all 5 tests (default)
- **Development Focus**: Select "Game" and "Web OS" only
- **Content Focus**: Select "Blog" and "Fashion" only

### Temperature Control

**What it looks like**: A slider from 0.0 to 2.0 with current value display

**Understanding Temperature**:
- **0.0-0.3**: More predictable, conservative responses
- **0.4-0.7**: Balanced creativity and reliability (recommended)
- **0.8-1.2**: More creative, varied responses
- **1.3-2.0**: Highly creative, potentially unpredictable

**How to adjust**:
1. Drag the slider left/right
2. Watch the number update in real-time
3. Release to set the temperature

**Recommendations**:
- **First-time users**: Use 0.7 (default)
- **Testing consistency**: Use 0.3-0.5
- **Creative exploration**: Use 0.8-1.2
- **Research purposes**: Test multiple temperatures

### Parallel Execution Toggle

**What it looks like**: A checkbox labeled "Run in parallel"

**What it does**:
- **Unchecked (default)**: Run tests one by one (sequential)
- **Checked**: Run multiple tests simultaneously

**When to use parallel**:
- **Faster results**: When you have a powerful computer
- **Multiple cores**: If your CPU has 4+ cores
- **Time constraints**: When you need quick results

**When to use sequential**:
- **Limited resources**: Older computers or laptops
- **Debugging**: When troubleshooting issues
- **Stability**: When experiencing connection problems

### Action Buttons

#### Run Benchmark Button
- **Appearance**: Blue button labeled "Run Benchmark"
- **Function**: Starts the benchmark with current settings
- **State changes**:
  - **Normal**: Ready to run
  - **Disabled**: During execution
  - **Text changes**: Shows "Running..." during execution

#### Generate Report Button
- **Appearance**: Standard button labeled "Generate Report"
- **Function**: Creates HTML report from existing results
- **When to use**: After running benchmarks, before sharing results

## Status Section

This section appears dynamically when you run benchmarks and provides real-time feedback.

### During Benchmark Execution

**What you'll see**:
```
Benchmark Status
[spinner] Starting benchmark execution...
```

**Progress indicators**:
- **Spinner**: Rotating animation showing activity
- **Status messages**: Real-time updates on progress
- **Test names**: Which test is currently running

### Successful Completion

**What you'll see**:
```
[checkmark] Benchmark completed successfully!
[Output window with command results]
[Refresh Results button]
```

**Information displayed**:
- **Success confirmation**: Green checkmark and message
- **Command output**: Detailed execution log
- **Next steps**: Option to refresh and view results

### Error Conditions

**What you'll see**:
```
[cross] Benchmark failed: [error message]
```

**Common error messages**:
- **Connection failed**: LM Studio not running
- **Model not found**: Selected model unavailable
- **Timeout**: Test took too long to complete

**Error recovery**:
1. Check the error message for specific guidance
2. Verify LM Studio is running with model loaded
3. Try running with different settings
4. Use the "Refresh" button to retry

## Results Section

After running benchmarks, this section displays your results in an organized table.

### Model Comparison Table

**Table structure**:
```
| Test Name          | Model A | Model B | Model C | Preview |
|--------------------|---------|---------|---------|---------|
| Media Dashboard    | 7.2/10  | 6.8/10  | 8.1/10  | [Preview]|
| Browser Game       | 6.5/10  | 7.2/10  | 7.8/10  | [Preview]|
| Blog Page          | 8.1/10  | 7.5/10  | 7.3/10  | [Preview]|
| Fashion Landing    | 7.5/10  | 8.2/10  | 6.9/10  | [Preview]|
| Web OS             | 6.9/10  | 7.1/10  | 7.4/10  | [Preview]|
```

**Understanding the scores**:
- **Format**: `X.X/10` (0-10 scale)
- **Color coding**: Higher scores appear more prominent
- **Hover details**: Mouse over scores for breakdown

### Score Breakdowns (Tooltips)

**Hover over any score** to see detailed breakdown:
```
UI Quality: 8/10
Functionality: 7/10  
Code Structure: 9/10
Responsiveness: 6/10
Creativity: 7/10
Duration: 45.2s
```

**Score categories explained**:
- **UI Quality**: Visual design, styling, layout
- **Functionality**: Interactive features, JavaScript
- **Code Structure**: HTML organization, best practices
- **Responsiveness**: Mobile-friendly design
- **Creativity**: Innovation, polish, advanced features

### Preview Buttons

**What they do**: Open the generated HTML in the preview frame

**How to use**:
1. Click any "Preview" button in the results table
2. The generated content appears in the preview section below
3. Interact with the content as if it were a live website

**Preview capabilities**:
- **Full interaction**: Click buttons, fill forms, use navigation
- **Responsive testing**: Resize the preview to test mobile layouts
- **Code inspection**: Right-click to view source code
- **Performance testing**: Observe loading and animations

## Preview Section

This section displays the actual HTML generated by your model during benchmarks.

### Preview Frame

**What it looks like**: A large iframe showing the generated web page

**Features**:
- **Full rendering**: Complete HTML, CSS, and JavaScript execution
- **Interactive elements**: All buttons, forms, and interactions work
- **Responsive behavior**: Test different screen sizes
- **Real content**: See exactly what your model created

### Using the Preview

**Testing functionality**:
1. **Media Dashboard**: Try search, filter, and lightbox features
2. **Browser Game**: Play the Snake game with keyboard/touch
3. **Blog Page**: Test navigation, dark mode, and reading progress
4. **Fashion Landing**: Check animations, hover effects, and forms
5. **Web OS**: Drag windows, use apps, test desktop simulation

**Quality assessment**:
- **Visual appeal**: Does it look professional and polished?
- **Functionality**: Do all features work as expected?
- **User experience**: Is it intuitive and easy to use?
- **Code quality**: View source to assess HTML structure

## Advanced Features

### Real-time Updates

The web UI automatically updates when:
- **New benchmarks complete**: Results appear immediately
- **Models change**: Refresh to see new model options
- **Reports generate**: Links to new reports appear

### Keyboard Shortcuts

- **Ctrl/Cmd + R**: Refresh the page and results
- **Ctrl/Cmd + Enter**: Run benchmark (when focused on controls)
- **Escape**: Close modal dialogs and previews

### Browser Compatibility

The web UI works with all modern browsers:
- **Chrome/Chromium**: Full feature support
- **Firefox**: Full feature support  
- **Safari**: Full feature support
- **Edge**: Full feature support

**Mobile support**: Limited but functional for viewing results

## Common Workflows

### First-Time User Workflow

1. **Start LM Studio** with your preferred model
2. **Launch Web UI**: `cd ui-server && npm start`
3. **Open Browser**: Go to http://localhost:3000/dashboard3/
4. **Select Model**: Choose your loaded model
5. **Quick Test**: Select just "Media Dashboard" test
6. **Run Benchmark**: Click "Run Benchmark"
7. **Review Results**: Check score and preview
8. **Full Test**: Select all tests and run again
9. **Generate Report**: Click "Generate Report"
10. **Share Results**: Send the HTML report to others

### Model Comparison Workflow

1. **Benchmark Model A**: Run full test suite
2. **Benchmark Model B**: Run full test suite with different model
3. **Compare Results**: View side-by-side in results table
4. **Preview Differences**: Click preview buttons to compare outputs
5. **Generate Comparison**: Use "Generate Report" for detailed analysis

### Research Workflow

1. **Baseline Test**: Run with temperature 0.7
2. **Variation Tests**: Run with different temperatures
3. **Compare Results**: Analyze how temperature affects scores
4. **Document Findings**: Take notes on optimal settings
5. **Generate Reports**: Create reports for each configuration

## Troubleshooting Web UI Issues

### "No Models Available"

**Symptoms**: Model dropdown is empty or shows error

**Solutions**:
1. **Check LM Studio**: Ensure it's running with a model loaded
2. **Verify Connection**: Try http://localhost:1234/v1/models in browser
3. **Refresh Page**: Click refresh or reload the browser
4. **Check Console**: Open browser dev tools for error messages

### "Benchmark Failed" Errors

**Common causes and solutions**:

**Connection Issues**:
- Ensure LM Studio is running
- Check model is fully loaded
- Verify port 1234 is available

**Timeout Errors**:
- Reduce the number of tests running
- Check your internet connection
- Try with a smaller model

**Model Errors**:
- Verify model name is correct
- Check model supports chat completions
- Try with a different model

### Preview Not Working

**Symptoms**: Preview frame shows blank or error

**Solutions**:
1. **Check Content**: Some models may generate invalid HTML
2. **Console Errors**: Open dev tools to see JavaScript errors
3. **Browser Issues**: Try a different browser
4. **Security Settings**: Check browser security policies

### Slow Performance

**Symptoms**: UI is sluggish or unresponsive

**Solutions**:
1. **Close Other Tabs**: Free up browser resources
2. **Reduce Parallel Tests**: Disable parallel execution
3. **Check System Resources**: Monitor CPU and memory usage
4. **Restart Server**: Stop and restart the UI server

## Tips and Best Practices

### For Best Results

1. **Use Modern Browser**: Chrome, Firefox, Safari, or Edge
2. **Stable Connection**: Ensure stable LM Studio connection
3. **Reasonable Workload**: Don't run too many benchmarks simultaneously
4. **Save Results**: Generate reports before closing the browser

### For Accurate Comparisons

1. **Consistent Settings**: Use same temperature for all models
2. **Full Test Suite**: Run all 5 tests for complete picture
3. **Multiple Runs**: Run benchmarks 2-3 times for consistency
4. **Document Settings**: Note configuration for reproducibility

### For Research Purposes

1. **Systematic Testing**: Test one variable at a time
2. **Detailed Notes**: Record observations and insights
3. **Save Everything**: Generate reports for each configuration
4. **Version Control**: Keep track of model versions and settings

## Integration with Other Tools

### Exporting Results

1. **Generate Report**: Creates HTML report with all results
2. **Screenshot**: Take screenshots of interesting outputs
3. **Copy Data**: Manually copy scores from the table
4. **API Access**: Use REST API for programmatic access

### Sharing Results

1. **HTML Reports**: Share the generated report files
2. **Screenshots**: Share images of generated content
3. **Score Data**: Export score comparisons
4. **Configuration**: Share settings for reproducible tests

---

## Need Help?

- **Quick Reference**: Keep this guide open while using the web UI
- **CLI Alternative**: [CLI Usage Guide](04-cli-usage.md) for command-line options
- **Troubleshooting**: [Troubleshooting Guide](11-troubleshooting.md) for common issues
- **Configuration**: [Configuration Guide](06-configuration.md) for advanced settings

---

**Ready to start?** Launch the web UI and try your first benchmark:

```bash
cd ui-server
npm start
```

Then visit **http://localhost:3000/dashboard3/** to begin!
