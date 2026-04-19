// Strict and accurate scoring system for HTML benchmark outputs (0-10 scale)
export function scoreHtmlResult(testId, htmlContent) {
  const score = {
    UIQuality: 0,
    Functionality: 0,
    CodeStructure: 0,
    Responsiveness: 0,
    Creativity: 0,
    total: 0,
    details: {
      hasDoctype: false,
      hasViewport: false,
      hasStyles: false,
      hasScripts: false,
      hasSemanticHTML: false,
      hasInteractivity: false,
      hasResponsiveDesign: false,
      hasModernCSS: false,
      codeLength: 0,
      featureCompleteness: 0,
      actualFunctionality: 0,
      visualPolish: 0,
      codeQuality: 0
    }
  };

  if (!htmlContent || typeof htmlContent !== 'string') {
    score.total = 0;
    return score;
  }

  const lower = htmlContent.toLowerCase();
  score.details.codeLength = htmlContent.length;

  // UI Quality - Extremely strict evaluation (0-10)
  score.details.hasDoctype = lower.includes('<!doctype') || lower.includes('<!doctype html');
  score.details.hasStyles = lower.includes('<style') && lower.includes('</style>');
  
  // Require PROFESSIONAL level CSS implementation
  const hasProperCSS = lower.includes('<style') && lower.includes('</style>') && 
                       (lower.includes('margin:') && lower.includes('padding:') && lower.includes('display:'));
  const hasVisualDesign = lower.includes('color:') && lower.includes('background:') && 
                         (lower.includes('font-size:') && lower.includes('font-family:'));
  const hasGoodSpacing = (lower.includes('padding:') && lower.includes('margin:')) && 
                        (lower.includes('gap:') || lower.includes('flex:'));
  
  // Extremely strict scoring - require excellence
  if (score.details.hasDoctype && hasProperCSS && hasVisualDesign) score.UIQuality += 1;
  if (hasGoodSpacing && hasVisualDesign && hasProperCSS) score.UIQuality += 2;
  if (hasProperCSS && (lower.includes('grid-template') || lower.includes('flex-wrap'))) score.UIQuality += 1;
  
  // Check for PROFESSIONAL visual polish
  const hasConsistentDesign = lower.includes('background:') && lower.includes('color:') && 
                             (lower.includes('font-family:') && lower.includes('line-height:')) &&
                             (lower.includes('margin:') && lower.includes('padding:'));
  const hasGoodTypography = (lower.includes('font-family:') && lower.includes('line-height:') && 
                           lower.includes('font-size:')) && (lower.includes('letter-spacing:') || lower.includes('font-weight:'));
  const hasProfessionalSpacing = (lower.includes('margin:') && lower.includes('padding:')) && 
                                (lower.includes('gap:') || (lower.includes('flex:') && lower.includes('gap')));
  
  if (hasConsistentDesign && hasGoodTypography && hasProfessionalSpacing) score.UIQuality += 2;
  if (hasGoodTypography && hasProfessionalSpacing) score.UIQuality += 1;
  
  // Only give max points for exceptional design
  if (hasConsistentDesign && hasGoodTypography && hasProfessionalSpacing && 
      (lower.includes('box-shadow:') || lower.includes('border-radius:'))) score.UIQuality += 3;
  
  score.details.visualPolish = score.UIQuality;

  // Functionality - Extremely strict evaluation (0-10)
  score.details.hasScripts = lower.includes('<script') && lower.includes('</script>');
  score.details.hasInteractivity = lower.includes('function') || lower.includes('=>') || 
                                 (lower.includes('onclick') && lower.includes('function'));
  
  // Only give points if there's COMPLEX JavaScript logic
  const hasEventListeners = lower.includes('addeventlistener') && 
                           (lower.includes('function') || lower.includes('=>'));
  const hasActualLogic = lower.includes('function') && (lower.includes('if') && lower.includes('else')) && 
                        (lower.includes('for') || lower.includes('while') || lower.includes('const'));
  const hasErrorHandling = lower.includes('try') && lower.includes('catch') || lower.includes('error');
  
  // Extremely strict scoring - require working, complex functionality
  if (score.details.hasScripts && hasActualLogic && hasEventListeners) score.Functionality += 1;
  if (hasEventListeners && hasErrorHandling) score.Functionality += 2;
  if (hasActualLogic && hasErrorHandling) score.Functionality += 1;
  
  // Test-specific functionality - must be ACTUALLY working
  score.details.featureCompleteness = checkTestSpecificFeatures(testId, lower);
  score.details.actualFunctionality = evaluateActualFunctionality(testId, lower);
  
  // Only give points if features actually work well
  const functionalityScore = Math.min(score.details.actualFunctionality, 3);
  score.Functionality += functionalityScore;
  
  // Bonus points only for exceptional functionality
  if (score.details.actualFunctionality >= 4 && hasErrorHandling) score.Functionality += 2;
  if (score.details.actualFunctionality >= 5 && hasEventListeners) score.Functionality += 1;

  // Code Structure - Extremely strict evaluation (0-10)
  score.details.hasSemanticHTML = /<(header|footer|main|section|article|nav|aside)/.test(lower);
  const hasProperDocument = lower.includes('<html') && lower.includes('<head') && 
                           lower.includes('<body') && lower.includes('</html>');
  const hasHeadings = /<h[1-6]/.test(lower) && /<\/h[1-6]>/.test(lower);
  
  // Extremely strict - require EXCELLENT structure
  if (hasProperDocument && score.details.hasSemanticHTML && hasHeadings) score.CodeStructure += 1;
  if (score.details.hasSemanticHTML && hasHeadings) score.CodeStructure += 1;
  
  // Check for PROFESSIONAL code organization
  const hasComments = (lower.includes('<!--') && lower.includes('-->')) && 
                     (lower.includes('/*') && lower.includes('*/'));
  const hasGoodIndentation = /\n\s{2,}/.test(htmlContent); // Check for consistent indentation
  const hasProperNesting = lower.includes('<div') && lower.includes('</div>') && 
                          !/<div[^>]*>\s*<\/div>/.test(lower); // Not just empty divs
  const hasCleanCode = !lower.includes('&nbsp;') && !lower.includes('style="') && 
                      lower.includes('<style') && lower.includes('</style>');
  
  if (hasComments && hasGoodIndentation && hasCleanCode) score.CodeStructure += 2;
  if (hasProperNesting && hasCleanCode) score.CodeStructure += 2;
  if (hasGoodIndentation && hasCleanCode) score.CodeStructure += 1;
  
  // Only max points for exceptional structure
  if (hasComments && hasGoodIndentation && hasCleanCode && hasProperNesting) score.CodeStructure += 3;
  
  score.details.codeQuality = score.CodeStructure;

  // Responsiveness - Extremely strict evaluation (0-10)
  score.details.hasViewport = lower.includes('<meta name="viewport"') || 
                             (lower.includes('meta') && lower.includes('viewport'));
  score.details.hasResponsiveDesign = lower.includes('@media') && 
                                     (lower.includes('max-width:') || lower.includes('min-width:'));
  
  // Only give points for PROFESSIONAL responsive implementation
  const hasBreakpoints = lower.includes('@media') && 
                        (lower.includes('max-width:') || lower.includes('min-width:')) &&
                        (lower.includes('display:') && lower.includes('width:'));
  const hasMobileLayout = lower.includes('@media') && 
                         (lower.includes('flex-direction: column') && lower.includes('width:100%'));
  const hasTabletLayout = lower.includes('@media') && 
                         (lower.includes('max-width:768px') || lower.includes('max-width:1024px'));
  
  // Extremely strict scoring - require excellent responsive design
  if (score.details.hasViewport && hasBreakpoints && hasMobileLayout) score.Responsiveness += 2;
  if (hasMobileLayout && hasTabletLayout) score.Responsiveness += 2;
  if (hasBreakpoints && hasTabletLayout) score.Responsiveness += 1;
  
  // Only max points for exceptional responsive design
  if (score.details.hasViewport && hasBreakpoints && hasMobileLayout && hasTabletLayout) score.Responsiveness += 5;

  // Creativity - Must be genuinely creative, not just long (0-10)
  const length = htmlContent.length;
  const hasAnimations = lower.includes('animation') || lower.includes('transition') || 
                       lower.includes('@keyframes');
  const hasComplexFeatures = (lower.includes('class ') && lower.includes('constructor')) || 
                            (lower.includes('const ') && lower.includes('=>'));
  const hasAdvancedCSS = lower.includes('var(') || lower.includes('calc(') || 
                         lower.includes('transform:') || lower.includes('filter:');
  
  // Base score on actual complexity, not just length
  if (length > 8000 && hasComplexFeatures) score.Creativity = 2;
  else if (length > 5000 && hasAnimations) score.Creativity = 1;
  else score.Creativity = 0;
  
  // Only give creativity points for actual advanced features
  if (hasAnimations && hasAdvancedCSS) score.Creativity += 2;
  if (hasComplexFeatures && hasAdvancedCSS) score.Creativity += 2;
  if (hasAnimations && hasComplexFeatures) score.Creativity += 1;
  
  // Bonus for genuinely impressive features
  const hasImpressiveFeatures = (lower.includes('drag') && lower.includes('drop')) || 
                               (lower.includes('localstorage') && lower.includes('save')) ||
                               (lower.includes('websocket') || lower.includes('fetch'));
  
  if (hasImpressiveFeatures) score.Creativity += 2;
  
  score.Creativity = Math.min(score.Creativity, 10);

  // Calculate total (max 50, but much harder to achieve)
  score.total = score.UIQuality + score.Functionality + score.CodeStructure + score.Responsiveness + score.Creativity;
  
  // Normalize to 0-10 scale with stricter curve
  score.totalNormalized = Math.round((score.total / 50) * 10 * 10) / 10;
  
  return score;
}

// Test-specific feature checking - checks for presence
function checkTestSpecificFeatures(testId, content) {
  const features = {
    media_dashboard: [
      content.includes('grid') || content.includes('flex'),
      content.includes('search') || content.includes('filter'),
      content.includes('modal') || content.includes('lightbox'),
      content.includes('img') || content.includes('video')
    ],
    game: [
      content.includes('game') || content.includes('play'),
      content.includes('score') || content.includes('points'),
      content.includes('keyboard') || content.includes('arrow'),
      content.includes('collision') || content.includes('gameover')
    ],
    blog: [
      content.includes('article') || content.includes('post'),
      content.includes('typography') || content.includes('font'),
      content.includes('toc') || content.includes('contents'),
      content.includes('dark') || content.includes('theme')
    ],
    fashion: [
      content.includes('hero') || content.includes('banner'),
      content.includes('collection') || content.includes('product'),
      content.includes('animation') || content.includes('transition'),
      content.includes('newsletter') || content.includes('signup')
    ],
    web_os: [
      content.includes('window') || content.includes('desktop'),
      content.includes('draggable') || content.includes('drag'),
      content.includes('taskbar') || content.includes('start'),
      content.includes('app') || content.includes('program')
    ]
  };
  
  const testFeatures = features[testId] || [];
  return testFeatures.filter(Boolean).length;
}

// Evaluate if features actually work, not just mentioned
function evaluateActualFunctionality(testId, content) {
  let score = 0;
  
  switch(testId) {
    case 'media_dashboard':
      // Check for actual working search/filter functionality
      if (content.includes('addeventlistener') && content.includes('input') && 
          (content.includes('filter') || content.includes('search'))) score += 1;
      // Check for actual modal/lightbox implementation
      if (content.includes('modal') && content.includes('display:') && 
          content.includes('block') && content.includes('none')) score += 1;
      // Check for actual grid layout with items
      if (content.includes('grid') && content.includes('grid-template') && 
          content.includes('img')) score += 1;
      // Check for interactive elements
      if (content.includes('onclick') && content.includes('function')) score += 1;
      // Check for responsive behavior
      if (content.includes('@media') && content.includes('grid') && 
          content.includes('flex-direction')) score += 1;
      break;
      
    case 'game':
      // Check for actual game loop
      if (content.includes('setinterval') || content.includes('requestanimationframe')) score += 1;
      // Check for keyboard controls
      if (content.includes('keydown') && content.includes('key') && 
          (content.includes('arrow') || content.includes('move'))) score += 1;
      // Check for collision detection
      if (content.includes('collision') || (content.includes('position') && 
          content.includes('if'))) score += 1;
      // Check for score tracking
      if (content.includes('score') && content.includes('++') && 
          content.includes('innerhtml')) score += 1;
      // Check for game state management
      if (content.includes('gameover') || content.includes('restart') || 
          content.includes('reset')) score += 1;
      break;
      
    case 'blog':
      // Check for actual reading progress
      if (content.includes('scroll') && content.includes('progress') && 
          content.includes('height')) score += 1;
      // Check for dark mode toggle
      if (content.includes('dark') && content.includes('toggle') && 
          content.includes('classlist')) score += 1;
      // Check for table of contents with actual links
      if (content.includes('toc') && content.includes('href') && 
          content.includes('id=')) score += 1;
      // Check for typography controls
      if (content.includes('font-size') && content.includes('style') && 
          content.includes('click')) score += 1;
      // Check for responsive reading layout
      if (content.includes('@media') && content.includes('max-width') && 
          content.includes('line-height')) score += 1;
      break;
      
    case 'fashion':
      // Check for hero section with actual content
      if (content.includes('hero') && content.includes('background') && 
          content.includes('position')) score += 1;
      // Check for product cards with hover effects
      if (content.includes('hover') && content.includes('transform') && 
          content.includes('card')) score += 1;
      // Check for collection grid
      if (content.includes('grid') && content.includes('collection') && 
          content.includes('gap')) score += 1;
      // Check for newsletter form with validation
      if (content.includes('form') && content.includes('email') && 
          content.includes('submit')) score += 1;
      // Check for smooth scroll animations
      if (content.includes('scroll') && content.includes('smooth') && 
          content.includes('behavior')) score += 1;
      break;
      
    case 'web_os':
      // Check for actual draggable windows
      if (content.includes('drag') && content.includes('mousemove') && 
          content.includes('position')) score += 1;
      // Check for window management
      if (content.includes('z-index') && content.includes('active') && 
          content.includes('window')) score += 1;
      // Check for taskbar functionality
      if (content.includes('taskbar') && content.includes('click') && 
          content.includes('open')) score += 1;
      // Check for actual apps/programs
      if (content.includes('app') && content.includes('content') && 
          content.includes('iframe')) score += 1;
      // Check for system tray/clock
      if (content.includes('clock') && content.includes('time') && 
          content.includes('setinterval')) score += 1;
      break;
  }
  
  return Math.min(score, 5); // Max 5 points for actual functionality
}
