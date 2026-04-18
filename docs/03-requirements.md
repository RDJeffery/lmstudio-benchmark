# System Requirements

This guide outlines the hardware and software requirements for running the LM Studio Benchmark tool effectively.

## Minimum Requirements

### Software Requirements

#### Operating System
- **Windows**: Windows 10 or later
- **macOS**: macOS 10.15 (Catalina) or later
- **Linux**: Ubuntu 18.04+, Debian 10+, CentOS 8+, or equivalent

#### Node.js
- **Version**: 16.0.0 or higher
- **Recommendation**: 18.0.0 LTS or later
- **Package Manager**: npm (included with Node.js)

#### LM Studio
- **Version**: Latest stable version
- **Requirement**: Must be running with a model loaded
- **API**: OpenAI-compatible API must be enabled

#### Additional Software
- **Git**: For cloning the repository
- **Web Browser**: Chrome, Firefox, Safari, or Edge (for web UI)
- **Terminal/Command Prompt**: For CLI usage

### Hardware Requirements

#### Processor (CPU)
- **Minimum**: 2-core CPU @ 2.0 GHz
- **Recommended**: 4-core CPU @ 2.5 GHz or higher
- **Optimal**: 8-core CPU @ 3.0 GHz or higher

#### Memory (RAM)
- **Minimum**: 8 GB RAM
- **Recommended**: 16 GB RAM
- **Optimal**: 32 GB RAM or more

#### Storage Space
- **Minimum**: 500 MB free space
- **Recommended**: 2 GB free space
- **Optimal**: 5 GB free space (for multiple results)

#### Network
- **Internet Connection**: Required for downloading models and dependencies
- **Local Network**: For LM Studio API communication

## Recommended Specifications

### For Basic Usage

**System Type**: Laptop or desktop computer
- **CPU**: 4-core Intel i5 or AMD Ryzen 5
- **RAM**: 16 GB
- **Storage**: SSD with 2 GB free space
- **OS**: Windows 11, macOS 12+, or Ubuntu 20.04+

### For Advanced Usage

**System Type**: Desktop workstation
- **CPU**: 8-core Intel i7/i9 or AMD Ryzen 7/9
- **RAM**: 32 GB
- **Storage**: SSD with 5 GB free space
- **OS**: Windows 11, macOS 13+, or Ubuntu 22.04+

### For Research/Production

**System Type**: High-performance workstation
- **CPU**: 12+ core Intel i9 or AMD Ryzen 9
- **RAM**: 64 GB
- **Storage**: NVMe SSD with 10 GB free space
- **GPU**: Optional, for accelerated model inference
- **OS**: Windows 11 Pro, macOS 13+, or Ubuntu 22.04+

## Model-Specific Requirements

### Small Models (1-7B Parameters)
- **RAM**: 8 GB minimum, 16 GB recommended
- **CPU**: 4-core minimum
- **Performance**: Good for basic benchmarking

### Medium Models (8-13B Parameters)
- **RAM**: 16 GB minimum, 32 GB recommended
- **CPU**: 6-core minimum, 8-core recommended
- **Performance**: Good for comprehensive benchmarking

### Large Models (30B+ Parameters)
- **RAM**: 32 GB minimum, 64 GB recommended
- **CPU**: 8-core minimum, 12+ core recommended
- **GPU**: Recommended for acceptable performance
- **Performance**: Slower but usable for benchmarking

## Browser Requirements

### Web UI Compatibility

#### Supported Browsers
- **Chrome**: Version 90 or later
- **Firefox**: Version 88 or later
- **Safari**: Version 14 or later
- **Edge**: Version 90 or later

#### Browser Features Required
- **JavaScript**: Enabled
- **Local Storage**: Enabled
- **CSS Grid**: Supported
- **Flexbox**: Supported
- **ES6+**: JavaScript features

#### Mobile Support
- **iOS**: Safari 14+
- **Android**: Chrome 90+
- **Functionality**: Limited to viewing results only

## Network Requirements

### Local Network
- **LM Studio API**: Must be accessible on localhost:1234
- **Web Server**: Runs on localhost:3000 (configurable)
- **Firewall**: Must allow local network communication

### Internet Connectivity
- **Initial Setup**: Required for downloading Node.js and dependencies
- **Model Downloads**: Required for LM Studio model acquisition
- **Documentation**: Optional, for accessing online help

## Installation Space Requirements

### Tool Installation
- **Source Code**: ~50 MB
- **Dependencies**: ~200 MB
- **Total**: ~250 MB initial

### Runtime Space
- **Results**: ~10 MB per model (5 tests × 2 files each)
- **Logs**: ~5 MB per day (with logging enabled)
- **Reports**: ~1 MB per generated report
- **Total**: ~50 MB for moderate usage

### Storage Planning
- **Light Usage**: 500 MB total space
- **Regular Usage**: 2 GB total space
- **Heavy Usage**: 5 GB+ total space

## Performance Considerations

### Factors Affecting Performance

#### CPU Performance
- **Model Inference Speed**: Directly impacts benchmark duration
- **Parallel Execution**: Benefits from multiple cores
- **System Responsiveness**: Affected by high CPU usage

#### Memory Performance
- **Model Loading**: Must fit model in RAM
- **Multi-tasking**: Multiple applications slow performance
- **System Stability**: Insufficient RAM causes crashes

#### Storage Performance
- **SSD vs HDD**: SSD significantly improves loading times
- **Available Space**: Insufficient space causes errors
- **File I/O**: Affects result saving and report generation

### Optimization Recommendations

#### For Faster Benchmarking
1. **Use SSD Storage**: Faster file operations
2. **Increase RAM**: Prevents swapping and crashes
3. **Use Multiple Cores**: Enable parallel execution
4. **Optimize Model Choice**: Use appropriately sized models

#### For Better Reliability
1. **Stable Power Supply**: Prevents interruption
2. **Cooling System**: Prevents thermal throttling
3. **Regular Updates**: Keep software current
4. **Backup Storage**: Preserve important results

## Compatibility Notes

### Operating System Specific

#### Windows
- **PowerShell**: Recommended over Command Prompt
- **Windows Defender**: May need exceptions for Node.js
- **Long Path Names**: Enable long path support if needed

#### macOS
- **Xcode Command Line Tools**: Required for some Node.js packages
- **Gatekeeper**: May need to allow Node.js to run
- **File System**: Case-sensitive by default on some configurations

#### Linux
- **Package Manager**: Use distribution's package manager
- **Permissions**: May need sudo for some operations
- **Dependencies**: Install build tools for native modules

### Virtual Machine Support

#### Supported
- **VMware**: Works with adequate resources
- **VirtualBox**: Works with sufficient RAM/CPU
- **Docker**: Possible but not officially supported

#### Limitations
- **Performance**: Reduced compared to native
- **Graphics**: Limited GPU acceleration
- **File Sharing**: May affect performance

## Troubleshooting Requirements

### Common Issues

#### Installation Problems
- **Node.js Version**: Upgrade to supported version
- **Permissions**: Check file/directory permissions
- **Network**: Verify internet connectivity

#### Runtime Issues
- **Memory**: Increase RAM or reduce model size
- **Performance**: Check CPU usage and system load
- **Connection**: Verify LM Studio is running

#### Browser Issues
- **Compatibility**: Use supported browser version
- **JavaScript**: Ensure JavaScript is enabled
- **Cache**: Clear browser cache if needed

## Upgrade Path

### From Minimum to Recommended

1. **Increase RAM**: Most impactful upgrade
2. **Upgrade CPU**: Improves benchmark speed
3. **Add SSD**: Improves overall responsiveness
4. **Update OS**: Ensures compatibility

### Future Considerations

#### Emerging Requirements
- **Larger Models**: May require more RAM/CPU
- **New Features**: May need additional resources
- **Browser Updates**: May require newer browser versions

#### Scalability Planning
- **Multiple Users**: Consider resource sharing
- **Automated Testing**: Plan for increased load
- **Result Storage**: Plan for data growth

## Verification

### Testing Your Setup

#### Basic Verification
```bash
# Check Node.js version
node --version

# Check npm version
npm --version

# Check LM Studio connection
curl http://localhost:1234/v1/models
```

#### Performance Verification
```bash
# Run quick benchmark
npm run benchmark -- run --tests "media_dashboard"

# Monitor system resources
# (Use Task Manager, Activity Monitor, or top)
```

#### Full Verification
```bash
# Run complete benchmark suite
npm run benchmark -- run

# Generate and view report
npm run benchmark -- report
```

## Need Help?

- **Installation Issues**: [Installation Guide](02-installation.md)
- **Performance Problems**: [Troubleshooting Guide](11-troubleshooting.md)
- **Compatibility Questions**: [Configuration Guide](06-configuration.md)

---

**Ready to get started?** Check the [Installation Guide](02-installation.md) for detailed setup instructions, or jump to the [Quick Start Guide](01-quick-start.md) to begin benchmarking right away!
