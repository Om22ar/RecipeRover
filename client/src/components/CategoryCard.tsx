import { Category } from "@shared/schema";

interface CategoryCardProps {
  category: Category;
  onClick?: () => void;
}

export function CategoryCard({ category, onClick }: CategoryCardProps) {
  return (
    <div className="text-center group cursor-pointer" onClick={onClick}>
      <div 
        className={`bg-gradient-to-br ${category.color} rounded-xl p-6 mb-4 group-hover:shadow-lg transition-all`}
      >
        <div className="text-3xl">{category.icon}</div>
      </div>
      <h4 className="font-semibold text-gray-900">{category.nameAr}</h4>
      <p className="text-sm text-gray-600">{category.serviceCount} خدمة</p>
    </div>
  );
}
