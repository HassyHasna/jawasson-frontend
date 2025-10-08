import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Star, Quote } from 'lucide-react';

interface Review {
  _id: string;
  name: string;
  nationality: string;
  property: string;
  rating: number;
  review: string;
  date: string;
}

export const CustomerReviews: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [newReview, setNewReview] = useState<Review>({
    _id: '',
    name: '',
    nationality: '',
    property: '',
    rating: 0,
    review: '',
    date: '',
  });

  useEffect(() => {
    axios
      .get('http://localhost:5000/api/reviews')
      .then((res) => {
        if (res.data.success) {
          setReviews(res.data.data);
        } else {
          console.error('Failed to fetch reviews:', res.data.message);
        }
      })
      .catch((err) => console.error('Fetch reviews error:', err));
  }, []);

  const handleStarClick = (rating: number) => {
    setNewReview((prev) => ({ ...prev, rating }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setNewReview((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/reviews', {
        name: newReview.name,
        nationality: newReview.nationality,
        property: newReview.property,
        rating: newReview.rating,
        review: newReview.review,
      });
      if (response.data.success) {
        setReviews([response.data.data, ...reviews]);
        setNewReview({ _id: '', name: '', nationality: '', property: '', rating: 0, review: '', date: '' });
        alert('Thank you for your feedback!');
      } else {
        console.error('Failed to save review:', response.data.message);
      }
    } catch (err) {
      console.error('Submit review error:', err);
    }
  };

  const averageRating = reviews.reduce((sum, r) => sum + r.rating, 0) / Math.max(reviews.length, 1);

  return (
    <section className="py-6 bg-white dark:bg-gray-900">
      <div className=" mx-auto px-4 sm:px-6 lg:px-6">
        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100 mb-2">
            What Our Clients Say
          </h2>
          <p className="text-base text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Real stories from clients who found their dream properties
          </p>
          <div className="flex items-center justify-center space-x-3 mt-2">
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.round(averageRating) ? 'text-yellow-400 fill-current' : 'text-gray-300 dark:text-gray-600'
                  }`}
                />
              ))}
            </div>
            <span className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              {averageRating.toFixed(1)}
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">({reviews.length} reviews)</span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {reviews.map((review) => (
            <div
              key={review._id}
              className="bg-gray-50 dark:bg-gray-800 p-3 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 max-w-xs w-full"
            >
              <Quote className="w-5 h-5 text-blue-600 dark:text-blue-400 mb-1" />
              <div className="flex items-center space-x-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3 h-3 ${
                      i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300 dark:text-gray-600'
                    }`}
                  />
                ))}
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-300 leading-tight mb-2 line-clamp-3">
                "{review.review}"
              </p>
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400 mb-2">{review.property}</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-gray-900 dark:text-gray-100">{review.name}</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">{review.nationality}</p>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {new Date(review.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Review Form */}
        <div className="mt-6 max-w-lg mx-auto">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3 text-center">
            Share Your Experience
          </h3>
          <form onSubmit={handleSubmit} className="bg-blue-50 dark:bg-blue-900/50 p-3 rounded-xl space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={newReview.name}
                onChange={handleInputChange}
                required
                className="p-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
              />
              <input
                type="text"
                name="nationality"
                placeholder="Your Nationality"
                value={newReview.nationality}
                onChange={handleInputChange}
                required
                className="p-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
              />
              <input
                type="text"
                name="property"
                placeholder="Property Name or Area"
                value={newReview.property}
                onChange={handleInputChange}
                required
                className="p-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 col-span-1 sm:col-span-2"
              />
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-gray-700 dark:text-gray-300 text-sm font-medium">Your Rating:</span>
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-5 h-5 cursor-pointer ${
                    star <= newReview.rating ? 'text-yellow-400 fill-current' : 'text-gray-300 dark:text-gray-600'
                  }`}
                  onClick={() => handleStarClick(star)}
                />
              ))}
            </div>

            <textarea
              name="review"
              placeholder="Your Review"
              value={newReview.review}
              onChange={handleInputChange}
              required
              rows={3}
              className="p-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 w-full"
            />

            <div className="text-center">
              <button
                type="submit"
                className="bg-blue-600 dark:bg-blue-500 text-white px-5 py-2 rounded-lg font-medium text-sm hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors"
              >
                Submit Review
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};