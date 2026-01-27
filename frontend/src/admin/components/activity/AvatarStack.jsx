const AvatarStack = ({ users = [], max = 3 }) => {
  const visible = users.slice(0, max);
  const extra = users.length - max;

  return (
    <div className="flex -space-x-3">
      {visible.map((user, index) => (
        <img
          key={index}
          src={user.avatar}
          alt={user.name}
          className="
            h-8 w-8 rounded-full
            border-2 border-white
            object-cover
            shadow-sm
          "
        />
      ))}

      {extra > 0 && (
        <div
          className="
            h-8 w-8 rounded-full
            bg-gradient-to-br from-purple-600 to-pink-500
            text-white text-xs font-semibold
            flex items-center justify-center
            border-2 border-white
            shadow-sm
          "
        >
          +{extra}
        </div>
      )}
    </div>
  );
};

export default AvatarStack;
