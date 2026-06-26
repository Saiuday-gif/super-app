const CategoryCard = ({ category, isSelected, onToggle }) => {
  return (
    <div 
      onClick={onToggle}
      className={`p-4 border rounded cursor-pointer ${isSelected ? 'border-green-500 bg-green-100' : 'border-gray-300'}`}
    >
      <h3 className="font-bold">{category}</h3>
    </div>
  );
};

export default CategoryCard;