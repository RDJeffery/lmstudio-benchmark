// Enhanced rubric scorer for HTML benchmark outputs (0-10 scale)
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
      featureCompleteness: 0
    }
  };

  if (!htmlContent || typeof htmlContent !== 'string') {
    score.total = 0;
    return score;
  }

  const lower = htmlContent.toLowerCase();
  score.details.codeLength = htmlContent.length;

  // UI Quality (0-10)
  score.details.hasDoctype = lower.includes('<!doctype') || lower.includes('<!doctype html');
  score.details.hasStyles = lower.includes('<style') || lower.includes('style=') || lower.includes('class=');
  score.details.hasModernCSS = lower.includes('grid') || lower.includes('flexbox') || lower.includes('var(') || lower.includes('clamp(');
  
  if (score.details.hasDoctype) score.UIQuality += 2;
  if (score.details.hasStyles) score.UIQuality += 3;
  if (score.details.hasModernCSS) score.UIQuality += 2;
  
  // Check for visual design elements
  const hasColors = lower.includes('color:') || lower.includes('background:') || lower.includes('#');
  const hasSpacing = lower.includes('padding') || lower.includes('margin') || lower.includes('gap');
  const hasTypography = lower.includes('font-family') || lower.includes('font-size') || lower.includes('line-height');
  
  if (hasColors) score.UIQuality += 1;
  if (hasSpacing) score.UIQuality += 1;
  if (hasTypography) score.UIQuality += 1;

  // Functionality (0-10)
  score.details.hasScripts = lower.includes('<script') || lower.includes('onclick') || lower.includes('addeventlistener');
  score.details.hasInteractivity = lower.includes('function') || lower.includes('=>') || lower.includes('event');
  
  if (score.details.hasScripts) score.Functionality += 3;
  if (score.details.hasInteractivity) score.Functionality += 3;
  
  // Test-specific functionality checks
  score.details.featureCompleteness = checkTestSpecificFeatures(testId, lower);
  score.Functionality += Math.min(score.details.featureCompleteness, 4);

  // Code Structure (0-10)
  score.details.hasSemanticHTML = /<header|<footer|<main|<section|<article|<nav/.test(lower);
  const hasHeadings = /<h[1-6]/.test(lower);
  const hasProperNesting = lower.includes('<html') && lower.includes('<head') && lower.includes('<body');
  
  if (score.details.hasSemanticHTML) score.CodeStructure += 3;
  if (hasHeadings) score.CodeStructure += 2;
  if (hasProperNesting) score.CodeStructure += 2;
  
  // Check for organized code structure
  const hasComments = lower.includes('<!--') || lower.includes('/*') || lower.includes('//');
  const hasIndentation = htmlContent.includes('  ') || htmlContent.includes('\t');
  
  if (hasComments) score.CodeStructure += 1;
  if (hasIndentation) score.CodeStructure += 2;

  // Responsiveness (0-10)
  score.details.hasViewport = lower.includes('<meta name="viewport"') || lower.includes('viewport');
  score.details.hasResponsiveDesign = lower.includes('@media') || lower.includes('max-width') || lower.includes('min-width');
  
  if (score.details.hasViewport) score.Responsiveness += 4;
  if (score.details.hasResponsiveDesign) score.Responsiveness += 3;
  
  // Check for mobile-friendly elements
  const hasFlexibleLayout = lower.includes('width:100%') || lower.includes('max-width') || lower.includes('flex-wrap');
  const hasTouchFriendly = lower.includes('touch') || lower.includes('pointer') || lower.includes('cursor:');
  
  if (hasFlexibleLayout) score.Responsiveness += 2;
  if (hasTouchFriendly) score.Responsiveness += 1;

  // Creativity (0-10)
  const length = htmlContent.length;
  if (length > 5000) score.Creativity = 4;
  else if (length > 3000) score.Creativity = 3;
  else if (length > 1500) score.Creativity = 2;
  else score.Creativity = 1;
  
  // Bonus for advanced features
  const hasAnimations = lower.includes('animation') || lower.includes('transition') || lower.includes('@keyframes');
  const hasComplexLogic = lower.includes('class ') || lower.includes('const ') || lower.includes('let ');
  const hasDataAttributes = lower.includes('data-');
  
  if (hasAnimations) score.Creativity += 2;
  if (hasComplexLogic) score.Creativity += 2;
  if (hasDataAttributes) score.Creativity += 1;
  
  score.Creativity = Math.min(score.Creativity, 10);

  // Calculate total (max 50, will be normalized to 0-10)
  score.total = score.UIQuality + score.Functionality + score.CodeStructure + score.Responsiveness + score.Creativity;
  
  // Normalize to 0-10 scale
  score.totalNormalized = Math.round((score.total / 50) * 10 * 10) / 10;
  
  return score;
}

// Test-specific feature checking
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
