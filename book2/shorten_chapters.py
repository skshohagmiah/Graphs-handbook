#!/usr/bin/env python3

import os
import re

def shorten_chapter(chapter_num):
    """Shorten a chapter by keeping essential code with comments"""
    filename = f"chapter-{chapter_num:02d}.html"
    
    if not os.path.exists(filename):
        return
    
    with open(filename, 'r') as f:
        content = f.read()
    
    # Find code blocks and shorten them while keeping comments
    # This is a simple approach - for complex cases, manual editing is better
    
    # Count lines to see if chapter needs shortening
    lines = content.split('\n')
    if len(lines) < 200:  # Skip if already short enough
        print(f"Chapter {chapter_num}: Already short ({len(lines)} lines)")
        return
    
    print(f"Chapter {chapter_num}: {len(lines)} lines - needs shortening")

# Check all chapters
for i in range(1, 41):
    shorten_chapter(i)
