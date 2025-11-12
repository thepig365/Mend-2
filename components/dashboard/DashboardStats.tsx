interface DashboardStatsProps {
  stats: {
    totalReflections: number;
    weeklyReflections: number;
    weeklyMoods: number;
  };
}

export default function DashboardStats({ stats }: DashboardStatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="modern-card p-8 group hover:bg-gradient-to-br hover:from-tiffany-soft/50 hover:to-white transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-tiffany-blue/20 to-tiffany-light/20 flex items-center justify-center">
            <span className="text-2xl">📝</span>
          </div>
        </div>
        <div className="text-4xl font-bold text-gray-900 mb-2">
          {stats.totalReflections}
        </div>
        <div className="text-sm font-medium text-gray-600">Total Reflections</div>
      </div>
      <div className="modern-card p-8 group hover:bg-gradient-to-br hover:from-tiffany-soft/50 hover:to-white transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center">
            <span className="text-2xl">📅</span>
          </div>
        </div>
        <div className="text-4xl font-bold text-gray-900 mb-2">
          {stats.weeklyReflections}
        </div>
        <div className="text-sm font-medium text-gray-600">This Week</div>
      </div>
      <div className="modern-card p-8 group hover:bg-gradient-to-br hover:from-tiffany-soft/50 hover:to-white transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-100 to-purple-50 flex items-center justify-center">
            <span className="text-2xl">💭</span>
          </div>
        </div>
        <div className="text-4xl font-bold text-gray-900 mb-2">
          {stats.weeklyMoods}
        </div>
        <div className="text-sm font-medium text-gray-600">Mood Entries</div>
      </div>
    </div>
  );
}

