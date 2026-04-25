interface CardProps {
  title: string;
  description: string;
  children?: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'success' | 'danger';
}

export default function Card({
  title,
  description,
  children,
  variant = 'primary',
}: CardProps) {
  const variantStyles = {
    primary: 'border-blue-500 bg-blue-50',
    secondary: 'border-gray-500 bg-gray-50',
    success: 'border-green-500 bg-green-50',
    danger: 'border-red-500 bg-red-50',
  };

  return (
    <div className={`border-l-4 ${variantStyles[variant]} p-6 rounded-lg shadow-md`}>
      <h3 className="text-lg font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      {children && <div className="mt-4">{children}</div>}
    </div>
  );
}
