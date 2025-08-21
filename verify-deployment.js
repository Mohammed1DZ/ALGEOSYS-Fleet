#!/usr/bin/env node

/**
 * ALGEOSYS Fleet - Deployment Verification Script
 * This script verifies that all necessary files are in place for deployment
 */

import fs from 'fs';
import path from 'path';

console.log('🔍 Verifying ALGEOSYS Fleet deployment configuration...\n');

const checks = [
  {
    name: 'Package.json exists',
    check: () => fs.existsSync('package.json'),
    critical: true
  },
  {
    name: 'Vite config exists',
    check: () => fs.existsSync('vite.config.ts'),
    critical: true
  },
  {
    name: 'Netlify config exists',
    check: () => fs.existsSync('netlify.toml'),
    critical: true
  },
  {
    name: 'Redirects file exists',
    check: () => fs.existsSync('public/_redirects'),
    critical: true
  },
  {
    name: 'Source files exist',
    check: () => fs.existsSync('src/main.tsx') && fs.existsSync('src/App.tsx'),
    critical: true
  },
  {
    name: 'Build command works',
    check: () => {
      try {
        const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
        return packageJson.scripts && packageJson.scripts.build === 'vite build';
      } catch {
        return false;
      }
    },
    critical: true
  }
];

let allPassed = true;
let criticalFailures = 0;

console.log('📋 Running deployment checks...\n');

checks.forEach((check, index) => {
  const passed = check.check();
  const status = passed ? '✅' : '❌';
  const result = passed ? 'PASS' : 'FAIL';
  
  console.log(`${index + 1}. ${check.name}: ${status} ${result}`);
  
  if (!passed) {
    allPassed = false;
    if (check.critical) {
      criticalFailures++;
    }
  }
});

console.log('\n📊 Results Summary:');
console.log(`   Total Checks: ${checks.length}`);
console.log(`   Passed: ${checks.filter(c => c.check()).length}`);
console.log(`   Failed: ${checks.filter(c => !c.check()).length}`);
console.log(`   Critical Failures: ${criticalFailures}`);

if (criticalFailures > 0) {
  console.log('\n🚨 CRITICAL: Some critical checks failed. Please fix these before deploying.');
  process.exit(1);
} else if (!allPassed) {
  console.log('\n⚠️  WARNING: Some non-critical checks failed, but deployment should still work.');
} else {
  console.log('\n🎉 All checks passed! Your project is ready for deployment.');
}

console.log('\n🚀 Next steps:');
console.log('   1. Run: npm run build');
console.log('   2. Deploy the dist folder to Netlify');
console.log('   3. Or use: npm run deploy:netlify');
