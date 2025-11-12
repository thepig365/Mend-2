-- Seed emotion matrix
INSERT INTO public.emotion_matrix (emotion, reflection_type, ai_prompt_template, content_ids) VALUES
('anxiety', 'grounding', 'Provide grounding techniques and reassurance for anxiety', '{}'),
('grief', 'meaning-making', 'Help find meaning and process loss', '{}'),
('guilt', 'forgiveness', 'Guide toward self-forgiveness and learning', '{}'),
('shame', 'self-compassion', 'Build self-compassion and challenge shame narratives', '{}'),
('anger', 'release', 'Help channel anger constructively', '{}'),
('loneliness', 'connection', 'Encourage connection and community', '{}'),
('sadness', 'comfort', 'Provide comfort and validation', '{}'),
('hope', 'renewal', 'Nurture hope and possibility', '{}'),
('gratitude', 'appreciation', 'Deepen gratitude practice', '{}'),
('joy', 'celebration', 'Celebrate and savor joy', '{}'),
('peace', 'serenity', 'Maintain and cultivate peace', '{}')
ON CONFLICT (emotion) DO NOTHING;

-- Seed content library with Scripture
INSERT INTO public.content_library (type, emotion_tags, content, metadata) VALUES
('scripture', ARRAY['anxiety'], '{"reference": "Philippians 4:6-7", "text": "Do not be anxious about anything, but in everything by prayer and supplication with thanksgiving let your requests be made known to God. And the peace of God, which surpasses all understanding, will guard your hearts and your minds in Christ Jesus."}', '{"book": "Philippians", "chapter": 4, "verses": "6-7"}'),
('scripture', ARRAY['anxiety'], '{"reference": "1 Peter 5:7", "text": "Casting all your anxieties on him, because he cares for you."}', '{"book": "1 Peter", "chapter": 5, "verse": 7}'),
('scripture', ARRAY['grief'], '{"reference": "Matthew 5:4", "text": "Blessed are those who mourn, for they will be comforted."}', '{"book": "Matthew", "chapter": 5, "verse": 4}'),
('scripture', ARRAY['grief'], '{"reference": "Psalm 34:18", "text": "The Lord is near to the brokenhearted and saves the crushed in spirit."}', '{"book": "Psalm", "chapter": 34, "verse": 18}'),
('scripture', ARRAY['guilt', 'shame'], '{"reference": "Isaiah 1:18", "text": "Come now, let us reason together, says the Lord: though your sins are like scarlet, they shall be as white as snow; though they are red like crimson, they shall become like wool."}', '{"book": "Isaiah", "chapter": 1, "verse": 18}'),
('scripture', ARRAY['anger'], '{"reference": "Psalm 37:8", "text": "Refrain from anger, and forsake wrath! Fret not yourself; it tends only to evil."}', '{"book": "Psalm", "chapter": 37, "verse": 8}'),
('scripture', ARRAY['loneliness'], '{"reference": "John 15:12", "text": "This is my commandment, that you love one another as I have loved you."}', '{"book": "John", "chapter": 15, "verse": 12}'),
('scripture', ARRAY['sadness'], '{"reference": "Psalm 94:19", "text": "When the cares of my heart are many, your consolations cheer my soul."}', '{"book": "Psalm", "chapter": 94, "verse": 19}'),
('scripture', ARRAY['hope'], '{"reference": "Romans 15:13", "text": "May the God of hope fill you with all joy and peace in believing, so that by the power of the Holy Spirit you may abound in hope."}', '{"book": "Romans", "chapter": 15, "verse": 13}'),
('scripture', ARRAY['gratitude'], '{"reference": "1 Thessalonians 5:18", "text": "Give thanks in all circumstances; for this is the will of God in Christ Jesus for you."}', '{"book": "1 Thessalonians", "chapter": 5, "verse": 18}'),
('scripture', ARRAY['joy'], '{"reference": "Psalm 118:24", "text": "This is the day that the Lord has made; let us rejoice and be glad in it."}', '{"book": "Psalm", "chapter": 118, "verse": 24}'),
('scripture', ARRAY['peace'], '{"reference": "John 14:27", "text": "Peace I leave with you; my peace I give to you. Not as the world gives do I give to you. Let not your hearts be troubled, neither let them be afraid."}', '{"book": "John", "chapter": 14, "verse": 27}')
ON CONFLICT DO NOTHING;

-- Seed quotes
INSERT INTO public.content_library (type, emotion_tags, content, metadata) VALUES
('quote', ARRAY['anxiety'], '{"author": "Marcus Aurelius", "text": "You have power over your mind - not outside events. Realize this, and you will find strength."}', '{}'),
('quote', ARRAY['grief'], '{"author": "Mary Oliver", "text": "Someone I loved once gave me a box full of darkness. It took me years to understand that this too, was a gift."}', '{}'),
('quote', ARRAY['guilt', 'shame'], '{"author": "Rumi", "text": "The wound is the place where the Light enters you."}', '{}'),
('quote', ARRAY['anger'], '{"author": "Seneca", "text": "Anger, if not restrained, is frequently more hurtful to us than the injury that provokes it."}', '{}'),
('quote', ARRAY['loneliness'], '{"author": "Hafiz", "text": "I wish I could show you, when you are lonely or in darkness, the astonishing light of your own being."}', '{}'),
('quote', ARRAY['hope'], '{"author": "C.S. Lewis", "text": "There are far, far better things ahead than any we leave behind."}', '{}')
ON CONFLICT DO NOTHING;

