'use client';
import api from '@/services/api.service';

export default function FavouriteButton({bookId}: {bookId: string}) {
  const toggleFavourite = async () => {
    try {
      await api.post('/favourites', {bookId});
      alert('Toggled Favorite!');
    } catch (err) {
      alert('Failed to update favorites.');
    }
  };

  return (
    <div className="flex justify-center w-full mt-4">
      <button onClick={toggleFavourite} className="text-sm text-blue-600 hover:text-blue-800 font-medium ">
        ❤️ Favourite
      </button>
    </div>
  );
}
