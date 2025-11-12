'use client';

import { useState, useEffect } from 'react';
import { Emotion } from '@/types';
import { EMOTION_CONFIG } from '@/lib/emotions/config';
import { getRandomBibleVerse } from '@/lib/emotions/scripture';
import { getPrayerForEmotion } from '@/lib/emotions/prayers';
import { ChevronDown, ChevronUp, Music, BookOpen, Quote, Heart, Sparkles, ExternalLink } from 'lucide-react';

interface EnhancedReflectionProps {
  reflection: {
    emotion: Emotion;
    ai_summary: string;
    created_at: string;
    user_input?: string | null;
  };
  christianMode?: boolean;
}

interface ReflectionParagraph {
  heading: string;
  content: string;
}

interface ReflectionSection {
  title: string;
  content: string;
  icon: React.ReactNode;
  type: 'music' | 'quote' | 'scripture' | 'prayer' | 'resources' | 'healing-prayer';
  links?: { text: string; url: string }[];
  bibleVerse?: { reference: string; text: string };
}

export default function EnhancedReflection({ reflection, christianMode = false }: EnhancedReflectionProps) {
  // Always expand reflection and "Healing by Praying" section by default
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['reflection', 'section-0']));
  const config = EMOTION_CONFIG[reflection.emotion];
  const bibleVerse = christianMode ? getRandomBibleVerse(reflection.emotion) : null;

  const toggleSection = (sectionId: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(sectionId)) {
      newExpanded.delete(sectionId);
    } else {
      newExpanded.add(sectionId);
    }
    setExpandedSections(newExpanded);
  };

  // Parse the AI summary to extract 3 paragraphs with headings
  const parseReflection = (text: string) => {
    const paragraphs: ReflectionParagraph[] = [];
    const sections: ReflectionSection[] = [];
    
    // Split by lines first to better detect section headers
    const lines = text.split('\n').map(l => l.trim()).filter(l => l);
    
    let currentParagraph: ReflectionParagraph | null = null;
    let currentSection: { title: string; content: string[]; type?: string } | null = null;
    let inParagraphs = true;
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      
      // Check for section headers (must be at start of line with **)
      if (line.match(/^\*\*Music to Listen\*\*/i)) {
        if (currentParagraph) paragraphs.push(currentParagraph);
        if (currentSection) sections.push(createSection(currentSection));
        currentSection = { title: 'Music to Listen', content: [], type: 'music' };
        currentParagraph = null;
        inParagraphs = false;
        continue;
      }
      
      if (line.match(/^\*\*Great Thinkers Quote\*\*/i)) {
        if (currentParagraph) paragraphs.push(currentParagraph);
        if (currentSection) sections.push(createSection(currentSection));
        currentSection = { title: 'Great Thinkers Quote', content: [], type: 'quote' };
        currentParagraph = null;
        inParagraphs = false;
        continue;
      }
      
      if (line.match(/^\*\*Healing by Praying\*\*/i)) {
        if (currentParagraph) paragraphs.push(currentParagraph);
        if (currentSection) sections.push(createSection(currentSection));
        currentSection = { title: 'Healing by Praying', content: [], type: 'healing-prayer' };
        currentParagraph = null;
        inParagraphs = false;
        continue;
      }
      
      if (line.match(/^\*\*Bible Scripture\*\*/i)) {
        if (currentParagraph) paragraphs.push(currentParagraph);
        if (currentSection) sections.push(createSection(currentSection));
        currentSection = { title: 'Bible Scripture', content: [], type: 'scripture' };
        currentParagraph = null;
        inParagraphs = false;
        continue;
      }
      
      if (line.match(/^\*\*Prayer\*\*/i)) {
        if (currentParagraph) paragraphs.push(currentParagraph);
        if (currentSection) sections.push(createSection(currentSection));
        currentSection = { title: 'Prayer', content: [], type: 'prayer' };
        currentParagraph = null;
        inParagraphs = false;
        continue;
      }
      
      if (line.match(/^\*\*Additional Resources\*\*/i)) {
        if (currentParagraph) paragraphs.push(currentParagraph);
        if (currentSection) sections.push(createSection(currentSection));
        currentSection = { title: 'Additional Resources', content: [], type: 'resources' };
        currentParagraph = null;
        inParagraphs = false;
        continue;
      }
      
      // Check for paragraph headings (bold text **text**)
      if (inParagraphs && line.match(/^\*\*(.+?)\*\*$/)) {
        const headingMatch = line.match(/^\*\*(.+?)\*\*$/);
        if (headingMatch && headingMatch[1].length < 80) {
          if (currentParagraph) {
            paragraphs.push(currentParagraph);
          }
          currentParagraph = {
            heading: headingMatch[1],
            content: '',
          };
          continue;
        }
      }
      
      // Add content to current section or paragraph
      if (currentSection) {
        // Skip empty lines in sections
        if (line) {
          currentSection.content.push(line);
        }
      } else if (currentParagraph) {
        if (line && !line.match(/^\*\*/)) {
          currentParagraph.content += (currentParagraph.content ? '\n\n' : '') + line;
        }
      } else if (inParagraphs) {
        // Create a default paragraph if none exists
        currentParagraph = {
          heading: 'Reflection',
          content: line,
        };
      }
    }
    
    // Add remaining paragraph and section
    if (currentParagraph) {
      paragraphs.push(currentParagraph);
    }
    if (currentSection) {
      sections.push(createSection(currentSection));
    }
    
    return { paragraphs, sections };
  };

  const createSection = (section: { title: string; content: string[]; type?: string }): ReflectionSection => {
    let content = section.content.join('\n').trim();
    const iconMap = {
      music: <Music className="w-5 h-5" />,
      quote: <Quote className="w-5 h-5" />,
      scripture: <BookOpen className="w-5 h-5" />,
      prayer: <Heart className="w-5 h-5" />,
      'healing-prayer': <Heart className="w-6 h-6" />,
      resources: <Sparkles className="w-5 h-5" />,
    };
    
    let links: { text: string; url: string }[] = [];
    
    // Parse music links - extract all songs
    if (section.type === 'music') {
      // Match all "Song Title" by Artist patterns
      const musicPattern = /"([^"]+)"\s+by\s+([^\n"]+)/gi;
      let match;
      const songs: { song: string; artist: string }[] = [];
      
      while ((match = musicPattern.exec(content)) !== null) {
        const song = match[1].trim();
        const artist = match[2].trim().replace(/\.$/, ''); // Remove trailing period
        songs.push({ song, artist });
      }
      
      // Create clickable links for each song
      songs.forEach(({ song, artist }) => {
        const searchQuery = encodeURIComponent(`${song} ${artist}`);
        links.push({
          text: `${song} by ${artist}`,
          url: `https://www.youtube.com/results?search_query=${searchQuery}`,
        });
      });
      
      // Clean up content to remove the song listings (they'll be shown as links)
      if (songs.length > 0) {
        content = 'Click on any song below to listen on YouTube:';
      }
    }
    
    // Clean up quote section - remove header if present
    if (section.type === 'quote') {
      content = content.replace(/^Great Thinkers Quote:?\s*/i, '').trim();
    }
    
    return {
      title: section.title,
      content,
      icon: iconMap[section.type as keyof typeof iconMap] || <Sparkles className="w-5 h-5" />,
      type: (section.type || 'resources') as any,
      links: links.length > 0 ? links : undefined,
    };
  };

  const { paragraphs, sections: initialSections } = parseReflection(reflection.ai_summary);
  let sections = [...initialSections];

  // Ensure we have exactly 3 paragraphs
  const reflectionParagraphs = paragraphs.length >= 3 
    ? paragraphs.slice(0, 3)
    : paragraphs.length > 0
    ? paragraphs
    : [{ heading: 'Reflection', content: reflection.ai_summary }];

  // Format prayer if it exists
  const formatPrayer = (prayerText: string): string => {
    let formatted = prayerText.trim();
    
    // Ensure it starts with "Heavenly Father,"
    if (!formatted.match(/^heavenly\s+father/i)) {
      formatted = 'Heavenly Father, ' + formatted;
    }
    
    // Ensure it ends with "In Jesus' name, Amen."
    if (!formatted.match(/in\s+jesus['']?\s+name[.,]?\s*amen[.]?$/i)) {
      formatted = formatted.replace(/\.$/, '') + '. In Jesus\' name, Amen.';
    }
    
    return formatted;
  };

  // Create "Healing by Praying" section if Christian mode (combines Scripture + Prayer)
  if (christianMode && bibleVerse) {
    // Check if AI generated a "Healing by Praying" section
    let healingPrayerSection = sections.find(s => s.type === 'healing-prayer');
    
    if (healingPrayerSection) {
      // Format the AI-generated prayer
      healingPrayerSection.content = formatPrayer(healingPrayerSection.content);
      healingPrayerSection.bibleVerse = bibleVerse;
    } else {
      // Check for separate prayer section
      const prayerSection = sections.find(s => s.type === 'prayer');
      let prayerContent = '';
      
      if (prayerSection) {
        prayerContent = formatPrayer(prayerSection.content);
        // Remove the separate prayer section
        sections = sections.filter(s => s.type !== 'prayer');
      } else {
        // Generate prayer based on the Bible verse
        const defaultPrayer = getPrayerForEmotion(reflection.emotion);
        // Enhance it to reference the verse
        prayerContent = defaultPrayer.replace(
          /Please help me/,
          `As Your Word says in ${bibleVerse.reference}, "${bibleVerse.text.split('.')[0]}." Please help me`
        );
      }
      
      // Create combined "Healing by Praying" section
      sections.unshift({
        title: 'Healing by Praying',
        content: prayerContent,
        icon: <Heart className="w-6 h-6" />,
        type: 'healing-prayer',
        bibleVerse: bibleVerse,
      });
    }
    
    // Remove any separate scripture sections (now combined)
    sections = sections.filter(s => s.type !== 'scripture');
  }

  // Ensure Music and Great Thinkers Quote sections always exist
  const hasMusic = sections.some(s => s.type === 'music');
  const hasQuote = sections.some(s => s.type === 'quote');
  const hasResources = sections.some(s => s.type === 'resources');

  if (!hasMusic) {
    sections.push({
      title: 'Music to Listen',
      content: 'Music can be a powerful companion in processing emotions. Consider exploring songs that resonate with your current feelings.',
      icon: <Music className="w-5 h-5" />,
      type: 'music',
    });
  }

  if (!hasQuote) {
    sections.push({
      title: 'Great Thinkers Quote',
      content: 'Reflect on wisdom from novelists, poets, philosophers, and great thinkers who have explored the depths of human emotion.',
      icon: <Quote className="w-5 h-5" />,
      type: 'quote',
    });
  }

  if (!hasResources) {
    sections.push({
      title: 'Additional Resources',
      content: 'Consider journaling, talking with a trusted friend, or engaging in a calming activity that helps you process your emotions.',
      icon: <Sparkles className="w-5 h-5" />,
      type: 'resources',
    });
  }

  // Sort sections in logical order: Healing by Praying (first), Music, Quote, Resources
  const sectionOrder = ['healing-prayer', 'scripture', 'prayer', 'music', 'quote', 'resources'];
  sections.sort((a, b) => {
    const aIndex = sectionOrder.indexOf(a.type);
    const bIndex = sectionOrder.indexOf(b.type);
    return (aIndex === -1 ? 999 : aIndex) - (bIndex === -1 ? 999 : bIndex);
  });

  // Ensure "Healing by Praying" section is expanded by default
  useEffect(() => {
    const healingPrayerIndex = sections.findIndex(s => s.type === 'healing-prayer');
    if (healingPrayerIndex >= 0 && !expandedSections.has(`section-${healingPrayerIndex}`)) {
      setExpandedSections(prev => new Set([...prev, `section-${healingPrayerIndex}`]));
    }
  }, [sections.length]); // Only run when sections change

  return (
    <div className="bg-gray-900 rounded-2xl border border-gray-700 shadow-xl overflow-hidden animate-scale-in">
      {/* Header - Enhanced Design */}
      <div className="bg-gradient-to-r from-tiffany-blue/15 via-tiffany-light/10 to-tiffany-blue/15 p-8 border-b border-gray-800">
        <div className="flex items-center gap-6">
          <div 
            className="w-20 h-20 rounded-2xl flex items-center justify-center text-5xl shadow-lg transition-transform duration-300 hover:scale-110"
            style={{ 
              backgroundColor: `${config.color}30`,
              boxShadow: `0 4px 12px ${config.color}30`
            }}
          >
            {config.emoji}
          </div>
          <div className="flex-1">
            <h2 className="text-3xl font-bold text-white mb-2">{config.label}</h2>
            <p className="text-base text-gray-300 flex items-center gap-2">
              <span>
                {new Date(reflection.created_at).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* User Input - Formatted as Paragraphs */}
      {reflection.user_input && (
        <div className="p-8 bg-gray-800 border-b border-gray-700">
          <div className="text-base font-semibold text-white mb-4">Your Reflection</div>
          <div className="space-y-4">
            {reflection.user_input
              .split(/\n\n+/)
              .filter(para => para.trim().length > 0)
              .map((paragraph, index) => (
                <p key={index} className="text-gray-200 leading-relaxed text-lg font-serif">
                  {paragraph.trim()}
                </p>
              ))}
          </div>
        </div>
      )}

      {/* Main Reflection - 3 Paragraphs with Headings - Enhanced */}
      <div className="p-8 space-y-8">
        {reflectionParagraphs.map((para, index) => {
          const sectionId = `paragraph-${index}`;
          const isExpanded = expandedSections.has(sectionId);
          
          return (
            <div 
              key={sectionId} 
              className="border-l-4 border-tiffany-blue/30 pl-6 py-4 rounded-r-lg bg-gradient-to-r from-tiffany-soft/20 to-transparent transition-all duration-300 hover:border-tiffany-blue/60 hover:from-tiffany-soft/30"
            >
              <SectionHeader
                title={para.heading}
                icon={<Heart className="w-6 h-6 text-tiffany-blue" />}
                isExpanded={isExpanded}
                onToggle={() => toggleSection(sectionId)}
              />
              {isExpanded && (
                <div className="mt-6 animate-fade-in">
                  <p className="text-gray-200 whitespace-pre-line leading-relaxed text-lg font-serif">
                    {para.content}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Additional Sections - Enhanced Design */}
      {sections.length > 0 && (
        <div className="border-t-2 border-gray-800 bg-gradient-to-b from-gray-900/60 to-black">
          {sections.map((section, index) => {
            const sectionId = `section-${index}`;
            const isExpanded = expandedSections.has(sectionId);
            
            return (
              <div 
                key={sectionId} 
                className={`
                  p-8 transition-all duration-300
                  ${section.type === 'healing-prayer' 
                    ? 'bg-gradient-to-r from-purple-900/80 via-blue-900/60 to-purple-900/80 border-l-4 border-purple-500 shadow-inner' 
                    : 'border-l-4 border-transparent hover:border-gray-700'
                  }
                  ${index < sections.length - 1 ? 'border-b border-gray-800' : ''}
                `}
              >
                <SectionHeader
                  title={section.title}
                  icon={section.icon}
                  isExpanded={isExpanded}
                  onToggle={() => toggleSection(sectionId)}
                />
                {isExpanded && (
                  <div className="mt-6 animate-fade-in">
                    {/* Healing by Praying Section - Prominent Display */}
                    {section.type === 'healing-prayer' && section.bibleVerse ? (
                      <div className="bg-gradient-to-br from-purple-900 via-blue-900 to-purple-900 border-2 border-purple-700 rounded-2xl p-8 shadow-xl">
                        {/* Bible Scripture - Prominent */}
                        <div className="mb-8 pb-8 border-b-2 border-purple-800">
                          <div className="flex items-start gap-4 mb-4">
                            <div className="w-12 h-12 rounded-xl bg-blue-800 flex items-center justify-center flex-shrink-0">
                              <BookOpen className="w-6 h-6 text-blue-300" />
                            </div>
                            <div className="flex-1">
                              <h4 className="text-xl font-bold text-white mb-4">Bible Scripture</h4>
                              <blockquote className="text-2xl text-gray-100 leading-relaxed font-serif mb-4 italic">
                                "{section.bibleVerse.text}"
                              </blockquote>
                              <p className="text-base font-semibold text-blue-400">
                                — {section.bibleVerse.reference}
                              </p>
                            </div>
                          </div>
                        </div>
                        
                        {/* Prayer - Based on Scripture */}
                        <div>
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-xl bg-purple-800 flex items-center justify-center flex-shrink-0">
                              <Heart className="w-6 h-6 text-purple-300" />
                            </div>
                            <div className="flex-1">
                              <h4 className="text-xl font-bold text-white mb-4">Prayer</h4>
                              <p className="text-gray-200 whitespace-pre-line leading-relaxed text-lg font-serif">
                                {section.content}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className={`p-4 rounded-lg ${
                        section.type === 'scripture' ? 'bg-blue-900/40 border border-blue-700' :
                        section.type === 'prayer' ? 'bg-purple-900/40 border border-purple-700' :
                        section.type === 'quote' ? 'bg-amber-900/30 border border-amber-700/70' :
                        section.type === 'music' ? 'bg-gray-800 border border-tiffany-blue/40' :
                        'bg-gray-800 border border-gray-700'
                      }`}>
                        {/* Music Section - Show clickable links */}
                        {section.type === 'music' && section.links && section.links.length > 0 ? (
                          <div>
                            <p className="text-gray-300 text-sm mb-4">Click on any song to listen on YouTube:</p>
                            <div className="space-y-3">
                              {section.links.map((link, linkIndex) => (
                                <a
                                  key={linkIndex}
                                  href={link.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center gap-3 px-4 py-3 bg-gray-700 rounded-lg border-2 border-tiffany-blue/40 hover:border-tiffany-blue/80 hover:bg-tiffany-blue/10 transition-all text-white font-medium group"
                                >
                                  <Music className="w-5 h-5 text-tiffany-light" />
                                  <span className="flex-1">{link.text}</span>
                                  <ExternalLink className="w-4 h-4 opacity-60 group-hover:opacity-100 text-tiffany-light" />
                                </a>
                              ))}
                            </div>
                          </div>
                        ) : section.type === 'quote' ? (
                          // Quote Section - Format nicely
                          <div className="space-y-3">
                            <blockquote className="text-lg italic text-gray-100 leading-relaxed border-l-4 border-amber-500 pl-4">
                              {section.content.split(' - ')[0]?.replace(/^["']|["']$/g, '')}
                            </blockquote>
                            {section.content.includes(' - ') && (
                              <p className="text-sm text-gray-300 text-right">
                                — {section.content.split(' - ')[1]?.trim()}
                              </p>
                            )}
                          </div>
                        ) : (
                          // Other sections
                          <p className="text-gray-200 whitespace-pre-line leading-relaxed">
                            {section.content}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function SectionHeader({ 
  title, 
  icon, 
  isExpanded, 
  onToggle 
}: { 
  title: string; 
  icon: React.ReactNode; 
  isExpanded: boolean; 
  onToggle: () => void;
}) {
  return (
    <button
      onClick={onToggle}
      className="w-full flex items-center justify-between text-left hover:bg-gray-800 -m-2 p-2 rounded-lg transition-colors group"
    >
      <div className="flex items-center gap-3">
        <div className="text-tiffany-blue group-hover:text-tiffany-dark transition-colors">{icon}</div>
        <h3 className="text-lg font-semibold text-white">{title}</h3>
      </div>
      {isExpanded ? (
        <ChevronUp className="w-5 h-5 text-gray-400" />
      ) : (
        <ChevronDown className="w-5 h-5 text-gray-400" />
      )}
    </button>
  );
}

