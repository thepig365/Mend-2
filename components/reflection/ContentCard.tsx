interface ContentCardProps {
  content: {
    type: string;
    content: any;
  };
}

export default function ContentCard({ content }: ContentCardProps) {
  if (!content) return null;

  if (content.type === 'scripture') {
    return (
      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <div className="text-sm font-semibold text-blue-900 mb-2">Scripture</div>
        <div className="text-blue-800 font-serif text-lg leading-relaxed mb-2">
          &ldquo;{content.content.text}&rdquo;
        </div>
        <div className="text-sm text-blue-700 font-medium">
          — {content.content.reference}
        </div>
      </div>
    );
  }

  if (content.type === 'quote') {
    return (
      <div className="mt-6 p-4 bg-purple-50 border border-purple-200 rounded-lg">
        <div className="text-sm font-semibold text-purple-900 mb-2">Quote</div>
        <div className="text-purple-800 font-serif text-lg leading-relaxed mb-2">
          &ldquo;{content.content.text}&rdquo;
        </div>
        <div className="text-sm text-purple-700 font-medium">
          — {content.content.author}
        </div>
      </div>
    );
  }

  return null;
}

