# Troubleshooting Guide

This comprehensive troubleshooting guide helps you diagnose and resolve common issues with the LM Studio Benchmark tool. Problems are organized by category with clear symptoms, causes, and solutions.

## Quick Diagnosis

### Before You Start

1. **Check the Basics**: Ensure LM Studio is running with a model loaded
2. **Verify Installation**: Confirm Node.js and the benchmark tool are properly installed
3. **Review Logs**: Look for error messages in the output
4. **Test Simple**: Try running a single test before complex operations

### Common Error Categories

- **Connection Issues**: Problems connecting to LM Studio
- **Installation Issues**: Problems with setup or dependencies
- **Execution Issues**: Problems during benchmark execution
- **UI Issues**: Problems with the web interface
- **Performance Issues**: Slow execution or timeouts
- **Result Issues**: Problems with generating or viewing results

---

## Connection Issues

### "Cannot connect to LM Studio"

**Symptoms**:
```
Error: Cannot connect to LM Studio at http://localhost:1234/v1
Error: fetch failed
Connection refused
```

**Causes**:
1. LM Studio is not running
2. LM Studio is running on different port
3. Model is not loaded in LM Studio
4. Firewall blocking connection
5. Network configuration issues

**Solutions**:

#### 1. Start LM Studio
```bash
# Launch LM Studio application
# Wait for it to fully load
# Load a model (any local model)
```

#### 2. Check LM Studio Status
```bash
# Test LM Studio API directly
curl http://localhost:1234/v1/models

# Should return JSON with available models
```

#### 3. Verify Model is Loaded
- Open LM Studio
- Check that a model shows "Loaded" status
- If not loaded, click "Load" on your desired model

#### 4. Check Port Configuration
```bash
# If LM Studio uses different port
npm run benchmark -- models --url http://localhost:8080/v1
```

#### 5. Firewall Issues
- Temporarily disable firewall to test
- Add exception for Node.js/LM Studio
- Check network settings

### "No models available"

**Symptoms**:
```
Available models:

No models found. Ensure LM Studio is running with a model loaded.
```

**Causes**:
1. LM Studio running but no model loaded
2. API endpoint changed
3. Connection issues

**Solutions**:

#### 1. Load Model in LM Studio
- Open LM Studio
- Browse models
- Click "Load" on desired model
- Wait for loading to complete

#### 2. Check API Endpoint
```bash
# Test different endpoints
curl http://localhost:1234/v1/models
curl http://localhost:1234/models
```

#### 3. Restart LM Studio
- Close LM Studio completely
- Restart the application
- Load model again

---

## Installation Issues

### "node: command not found"

**Symptoms**:
```
node: command not found
npm: command not found
```

**Causes**:
1. Node.js not installed
2. Node.js not in PATH
3. Installation corrupted

**Solutions**:

#### 1. Install Node.js
- Visit https://nodejs.org/
- Download LTS version
- Run installer
- Restart terminal

#### 2. Verify Installation
```bash
node --version
npm --version
```

#### 3. Fix PATH Issues
**Windows**:
```cmd
# Find Node.js installation
where node

# Add to PATH (example)
set PATH=%PATH%;C:\Program Files\nodejs\
```

**macOS/Linux**:
```bash
# Find Node.js installation
which node

# Add to PATH (example)
export PATH="/usr/local/bin:$PATH"
echo 'export PATH="/usr/local/bin:$PATH"' >> ~/.bashrc
```

### "npm install failed"

**Symptoms**:
```
npm ERR! code ENOENT
npm ERR! syscall open
npm ERR! errno -2
Permission denied
```

**Causes**:
1. Network issues
2. Permission problems
3. Corrupted npm cache
4. Node.js version incompatibility

**Solutions**:

#### 1. Clear npm Cache
```bash
npm cache clean --force
```

#### 2. Fix Permissions
**macOS/Linux**:
```bash
sudo chown -R $(whoami) ~/.npm
sudo chown -R $(whoami) /usr/local/lib/node_modules
```

**Windows**:
- Run Command Prompt as Administrator
- Try installation again

#### 3. Use Different Registry
```bash
npm config set registry https://registry.npmjs.org/
```

#### 4. Reinstall Node.js
- Uninstall Node.js completely
- Restart computer
- Reinstall latest LTS version

### "git: command not found"

**Symptoms**:
```
git: command not found
```

**Solutions**:

#### 1. Install Git
- Windows: Download from https://git-scm.com/
- macOS: `brew install git`
- Linux: `sudo apt-get install git`

#### 2. Download ZIP Instead
- Download repository as ZIP
- Extract to desired location
- Proceed with installation

---

## Execution Issues

### "Benchmark failed with timeout"

**Symptoms**:
```
Error: Request timed out after 300000ms
Benchmark failed: timeout
```

**Causes**:
1. Model is too slow
2. Test is too complex
3. System resources insufficient
4. Network issues

**Solutions**:

#### 1. Increase Timeout
```bash
npm run benchmark -- run --timeout 600000  # 10 minutes
```

#### 2. Use Faster Model
- Choose smaller/faster model
- Reduce context size
- Lower temperature

#### 3. Run Single Test
```bash
npm run benchmark -- run --tests "media_dashboard"
```

#### 4. Configure in File
```json
{
  "api": {
    "timeout": 600000
  }
}
```

### "Model not found"

**Symptoms**:
```
Error: Model 'model-name' not found
Available models: [different-model]
```

**Causes**:
1. Model name typo
2. Model not loaded
3. Model name changed

**Solutions**:

#### 1. List Available Models
```bash
npm run benchmark -- models
```

#### 2. Use Correct Model Name
```bash
npm run benchmark -- run --model "correct-model-name"
```

#### 3. Use Auto-Selection
```bash
npm run benchmark -- run  # Uses first available model
```

### "Test failed: [specific error]"

**Symptoms**:
```
Test failed: Invalid HTML
Test failed: JavaScript error
Test failed: Incomplete response
```

**Causes**:
1. Model generated invalid output
2. API connection issues
3. Model limitations

**Solutions**:

#### 1. Increase Retries
```bash
npm run benchmark -- run --retries 5
```

#### 2. Adjust Temperature
```bash
npm run benchmark -- run --temperature 0.5
```

#### 3. Use Different Model
- Try with different model family
- Use larger model if available

#### 4. Check Model Context
- Ensure model supports chat completions
- Check model token limits

---

## Web UI Issues

### "Web UI won't start"

**Symptoms**:
```
Error: listen EADDRINUSE :::3000
Port already in use
```

**Causes**:
1. Port 3000 already in use
2. Another instance running
3. Permission issues

**Solutions**:

#### 1. Kill Existing Process
```bash
# Find process using port 3000
lsof -ti:3000

# Kill it
kill -9 [PID]
```

#### 2. Use Different Port
```bash
PORT=3001 npm start
```

#### 3. Check for Multiple Instances
```bash
ps aux | grep node
kill all benchmark processes
```

### "Web UI shows blank page"

**Symptoms**:
- Blank white page
- No content loading
- JavaScript errors in console

**Causes**:
1. Server not running
2. File path issues
3. Browser cache

**Solutions**:

#### 1. Verify Server Running
```bash
curl http://localhost:3000/health
```

#### 2. Clear Browser Cache
- Hard refresh (Ctrl+F5)
- Clear cache and cookies
- Try different browser

#### 3. Check Browser Console
- Open Developer Tools (F12)
- Look for JavaScript errors
- Check Network tab for failed requests

### "Can't connect to API from Web UI"

**Symptoms**:
- API errors in browser console
- Models not loading
- Benchmark execution fails

**Causes**:
1. CORS issues
2. API server not running
3. Wrong API URL

**Solutions**:

#### 1. Check API Server
```bash
curl http://localhost:3000/api/models
```

#### 2. Verify LM Studio Connection
```bash
curl http://localhost:1234/v1/models
```

#### 3. Check Browser Console
- Open Developer Tools
- Look for CORS errors
- Check API request URLs

---

## Performance Issues

### "Benchmark running very slowly"

**Symptoms**:
- Tests taking extremely long time
- Progress seems stuck
- High CPU/memory usage

**Causes**:
1. Model is large/slow
2. System resources insufficient
3. Parallel execution overload
4. Network latency

**Solutions**:

#### 1. Use Smaller Model
- Choose 7B model instead of 70B
- Use quantized versions
- Reduce context size

#### 2. Optimize System Resources
- Close other applications
- Increase available RAM
- Use SSD for faster I/O

#### 3. Disable Parallel Execution
```bash
npm run benchmark -- run --parallel=false
```

#### 4. Adjust Model Parameters
```bash
npm run benchmark -- run --maxTokens 2048
```

### "Out of memory errors"

**Symptoms**:
```
JavaScript heap out of memory
Cannot allocate memory
System killed process
```

**Causes**:
1. Model too large for available RAM
2. Parallel execution overload
3. Memory leaks

**Solutions**:

#### 1. Increase Node.js Memory
```bash
NODE_OPTIONS="--max-old-space-size=4096" npm run benchmark -- run
```

#### 2. Use Smaller Model
- Choose model with lower RAM requirements
- Use quantized versions
- Reduce batch size

#### 3. Disable Parallel Execution
```json
{
  "benchmark": {
    "runParallel": false
  }
}
```

---

## Result Issues

### "No results generated"

**Symptoms**:
- No files in results directory
- Empty summary.json
- Report generation fails

**Causes**:
1. Benchmark failed completely
2. Permission issues
3. Disk space issues

**Solutions**:

#### 1. Check Benchmark Output
```bash
npm run benchmark -- run 2>&1 | tee benchmark.log
```

#### 2. Verify Directory Permissions
```bash
ls -la results/
chmod 755 results/
```

#### 3. Check Disk Space
```bash
df -h .
```

#### 4. Run Single Test
```bash
npm run benchmark -- run --tests "media_dashboard"
```

### "Report generation failed"

**Symptoms**:
```
Error: Report generation failed
No data available for report
```

**Causes**:
1. No benchmark results exist
2. Results corrupted
3. Permission issues

**Solutions**:

#### 1. Run Benchmark First
```bash
npm run benchmark -- run
```

#### 2. Check Results Directory
```bash
ls -la results/
```

#### 3. Clear and Retry
```bash
rm -rf results/*
npm run benchmark -- run
npm run benchmark -- report
```

### "Preview not working"

**Symptoms**:
- Preview frame shows blank
- Generated HTML doesn't load
- JavaScript errors in preview

**Causes**:
1. Generated HTML is invalid
2. Browser security restrictions
3. File path issues

**Solutions**:

#### 1. Check Generated HTML
```bash
cat results/model-name/test.html
```

#### 2. Open HTML Directly
```bash
open results/model-name/test.html
```

#### 3. Check Browser Console
- Open Developer Tools in preview
- Look for JavaScript errors
- Check for mixed content issues

---

## Configuration Issues

### "Invalid configuration"

**Symptoms**:
```
Error: Invalid configuration format
Configuration validation failed
```

**Causes**:
1. JSON syntax errors
2. Invalid option values
3. Missing required fields

**Solutions**:

#### 1. Validate JSON
```bash
# Use JSON validator
cat config/default.json | python -m json.tool
```

#### 2. Reset to Default
```bash
cp config/example.json config/default.json
```

#### 3. Check Configuration Guide
- Refer to [Configuration Guide](06-configuration.md)
- Verify all option values
- Check syntax and structure

---

## Environment-Specific Issues

### Windows-Specific Issues

#### "Command not recognized"
```cmd
'npm' is not recognized as internal or external command
```

**Solutions**:
1. Reinstall Node.js with "Add to PATH" option
2. Restart Command Prompt
3. Use full path to npm

#### "Permission denied"
```cmd
Access denied
Error: EPERM: operation not permitted
```

**Solutions**:
1. Run Command Prompt as Administrator
2. Change folder permissions
3. Disable antivirus temporarily

### macOS-Specific Issues

#### "Command not found"
```bash
zsh: command not found: npm
```

**Solutions**:
1. Reinstall Node.js
2. Update shell profile:
   ```bash
   echo 'export PATH="/usr/local/bin:$PATH"' >> ~/.zshrc
   source ~/.zshrc
   ```

#### "Node.js security"
```bash
node cannot be opened because the developer cannot be verified
```

**Solutions**:
1. Go to System Preferences > Security & Privacy
2. Allow Node.js to run
3. Use `sudo spctl --master-disable` (advanced)

### Linux-Specific Issues

#### "Permission denied"
```bash
npm: permission denied
```

**Solutions**:
1. Use npm with sudo (not recommended)
2. Fix npm permissions:
   ```bash
   sudo chown -R $(whoami) ~/.npm
   ```
3. Use Node Version Manager (nvm)

---

## Advanced Troubleshooting

### Debug Mode

Enable detailed logging for troubleshooting:

```bash
# Set debug logging
npm run benchmark -- run --debug

# Or configure in file
{
  "logging": {
    "level": "debug",
    "saveRaw": true,
    "logToFile": true
  }
}
```

### Log Analysis

Check log files for detailed error information:

```bash
# Check benchmark logs
tail -f logs/benchmark-$(date +%Y-%m-%d).log

# Check raw responses
ls -la logs/raw-responses/
```

### Test Individual Components

#### Test API Connection
```bash
curl -v http://localhost:1234/v1/models
```

#### Test CLI Installation
```bash
npm run benchmark -- --help
```

#### Test Web Server
```bash
curl http://localhost:3000/health
```

### Performance Profiling

Monitor system resources during execution:

```bash
# Monitor CPU and memory
top -p $(pgrep node)

# Monitor network connections
netstat -an | grep :1234
```

---

## Getting Help

### Self-Help Resources

1. **Check This Guide**: Look for your specific error
2. **Review Documentation**: Check relevant guides
3. **Search Issues**: Look for similar problems in GitHub issues
4. **Try Simple Cases**: Test with minimal configuration

### Community Support

1. **GitHub Issues**: Create detailed issue with:
   - Error messages
   - System information
   - Steps to reproduce
   - What you've tried

2. **Discussions**: Ask questions in GitHub discussions

3. **Documentation**: Check if issue is covered in guides

### Report Template

When reporting issues, include:

```markdown
## Issue Description
[Brief description of the problem]

## System Information
- OS: [Windows/macOS/Linux version]
- Node.js: [version]
- LM Studio: [version]
- Model: [model name and size]

## Error Messages
[Paste exact error messages]

## Steps to Reproduce
1. [Step 1]
2. [Step 2]
3. [Step 3]

## What I've Tried
- [Thing 1]
- [Thing 2]
- [Thing 3]

## Expected Behavior
[What should happen]
```

---

## Prevention Tips

### Regular Maintenance

1. **Keep Software Updated**: Node.js, LM Studio, system
2. **Monitor Resources**: Keep an eye on CPU/memory usage
3. **Clean Up**: Remove old results and logs periodically
4. **Backup Configs**: Save working configurations

### Best Practices

1. **Start Simple**: Begin with basic tests before complex ones
2. **Monitor Progress**: Watch for unusual behavior early
3. **Document Issues**: Keep notes on problems and solutions
4. **Test Regularly**: Verify system works after changes

---

## Need More Help?

- **Installation Help**: [Installation Guide](02-installation.md)
- **Configuration Help**: [Configuration Guide](06-configuration.md)
- **Usage Help**: [CLI Usage Guide](04-cli-usage.md) or [Web UI Guide](05-web-ui.md)
- **Community**: GitHub Issues and Discussions

---

**Still stuck?** Don't hesitate to create a GitHub issue with detailed information about your problem. The community is here to help!
