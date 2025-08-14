import React, { useState, useEffect } from 'react';
import { Star, ThumbsUp, ThumbsDown, MessageCircle, User, Calendar, Flag } from 'lucide-react';
import { Hotel } from '../services/hotelApi';

interface Review {
  id: string;
  hotelId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  title: string;
  content: string;
  helpful: number;
  notHelpful: number;
  verified: boolean;
  createdAt: string;
  updatedAt?: string;
  images?: string[];
  tags: string[];
  tripType: 'business' | 'leisure' | 'family' | 'solo' | 'couple';
  roomType?: string;
  stayDuration?: number;
}

interface ReviewFormData {
  rating: number;
  title: string;
  content: string;
  tripType: 'business' | 'leisure' | 'family' | 'solo' | 'couple';
  roomType: string;
  stayDuration: number;
  tags: string[];
  images: File[];
}

interface HotelReviewsProps {
  hotel: Hotel;
  onClose: () => void;
}

const HotelReviews: React.FC<HotelReviewsProps> = ({ hotel, onClose }) => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewForm, setReviewForm] = useState<ReviewFormData>({
    rating: 5,
    title: '',
    content: '',
    tripType: 'leisure',
    roomType: '',
    stayDuration: 1,
    tags: [],
    images: []
  });
  const [sortBy, setSortBy] = useState<'recent' | 'rating' | 'helpful'>('recent');
  const [filterRating, setFilterRating] = useState<number>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const availableTags = [
    'Clean', 'Comfortable', 'Good Location', 'Friendly Staff', 'Good Value',
    'Noisy', 'Small Room', 'Poor WiFi', 'Dirty', 'Uncomfortable',
    'Great Breakfast', 'Pool', 'Gym', 'Parking', 'Near Transit'
  ];

  const tripTypes = [
    { value: 'business', label: 'Business', icon: '💼' },
    { value: 'leisure', label: 'Leisure', icon: '🏖️' },
    { value: 'family', label: 'Family', icon: '👨‍👩‍👧‍👦' },
    { value: 'solo', label: 'Solo', icon: '🧳' },
    { value: 'couple', label: 'Couple', icon: '💑' }
  ];

  useEffect(() => {
    loadReviews();
  }, [hotel.id]);

  const loadReviews = async () => {
    // Simulate API call - in production this would fetch from your backend
    const mockReviews: Review[] = [
      {
        id: '1',
        hotelId: hotel.id,
        userId: 'user1',
        userName: 'Sarah M.',
        rating: 5,
        title: 'Excellent budget option in downtown!',
        content: 'I stayed here for a week and was pleasantly surprised. The location is perfect for exploring downtown Calgary, and the staff was incredibly friendly. The room was clean and comfortable, and the free breakfast was a nice bonus. Would definitely recommend for budget-conscious travelers.',
        helpful: 12,
        notHelpful: 1,
        verified: true,
        createdAt: '2024-01-15T10:30:00Z',
        tags: ['Clean', 'Good Location', 'Friendly Staff', 'Good Value'],
        tripType: 'leisure',
        roomType: 'Standard Double',
        stayDuration: 7
      },
      {
        id: '2',
        hotelId: hotel.id,
        userId: 'user2',
        userName: 'Mike R.',
        rating: 4,
        title: 'Good value for money',
        content: 'Stayed here for a business trip. The room was clean and the WiFi was reliable. Location is convenient for downtown meetings. Only downside was the room was a bit small, but for the price, it\'s acceptable.',
        helpful: 8,
        notHelpful: 2,
        verified: true,
        createdAt: '2024-01-10T14:20:00Z',
        tags: ['Clean', 'Good Location', 'Good WiFi'],
        tripType: 'business',
        roomType: 'Standard Single',
        stayDuration: 3
      },
      {
        id: '3',
        hotelId: hotel.id,
        userId: 'user3',
        userName: 'Jennifer L.',
        rating: 3,
        title: 'Okay but could be better',
        content: 'The hotel is in a good location and the staff is friendly. However, the room was quite noisy due to street traffic, and the bathroom could have been cleaner. For the price, I expected a bit more.',
        helpful: 5,
        notHelpful: 3,
        verified: false,
        createdAt: '2024-01-05T09:15:00Z',
        tags: ['Good Location', 'Friendly Staff', 'Noisy'],
        tripType: 'leisure',
        roomType: 'Standard Double',
        stayDuration: 2
      }
    ];

    setReviews(mockReviews);
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      const newReview: Review = {
        id: Date.now().toString(),
        hotelId: hotel.id,
        userId: 'currentUser',
        userName: 'You',
        rating: reviewForm.rating,
        title: reviewForm.title,
        content: reviewForm.content,
        helpful: 0,
        notHelpful: 0,
        verified: true,
        createdAt: new Date().toISOString(),
        tags: reviewForm.tags,
        tripType: reviewForm.tripType,
        roomType: reviewForm.roomType,
        stayDuration: reviewForm.stayDuration
      };

      setReviews(prev => [newReview, ...prev]);
      setShowReviewForm(false);
      setReviewForm({
        rating: 5,
        title: '',
        content: '',
        tripType: 'leisure',
        roomType: '',
        stayDuration: 1,
        tags: [],
        images: []
      });
    } catch (error) {
      console.error('Error submitting review:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleTagToggle = (tag: string) => {
    setReviewForm(prev => ({
      ...prev,
      tags: prev.tags.includes(tag)
        ? prev.tags.filter(t => t !== tag)
        : [...prev.tags, tag]
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setReviewForm(prev => ({
      ...prev,
      images: [...prev.images, ...files]
    }));
  };

  const removeImage = (index: number) => {
    setReviewForm(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const markHelpful = (reviewId: string, helpful: boolean) => {
    setReviews(prev => prev.map(review => {
      if (review.id === reviewId) {
        return {
          ...review,
          helpful: helpful ? review.helpful + 1 : review.helpful,
          notHelpful: helpful ? review.notHelpful : review.notHelpful + 1
        };
      }
      return review;
    }));
  };

  const filteredReviews = reviews
    .filter(review => filterRating === 0 || review.rating === filterRating)
    .sort((a, b) => {
      switch (sortBy) {
        case 'recent':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'rating':
          return b.rating - a.rating;
        case 'helpful':
          return b.helpful - a.helpful;
        default:
          return 0;
      }
    });

  const averageRating = reviews.length > 0 
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length 
    : 0;

  const ratingDistribution = [5, 4, 3, 2, 1].map(rating => ({
    rating,
    count: reviews.filter(r => r.rating === rating).length,
    percentage: reviews.length > 0 
      ? (reviews.filter(r => r.rating === rating).length / reviews.length) * 100 
      : 0
  }));

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Reviews for {hotel.name}</h2>
              <div className="flex items-center space-x-4 mt-2">
                <div className="flex items-center space-x-1">
                  <span className="text-2xl font-bold text-blue-600">{averageRating.toFixed(1)}</span>
                  <div className="flex items-center">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star
                        key={star}
                        className={`w-5 h-5 ${
                          star <= averageRating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <span className="text-gray-600">({reviews.length} reviews)</span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-2xl"
            >
              ×
            </button>
          </div>
        </div>

        <div className="p-6">
          {/* Rating Distribution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 mb-3">Rating Breakdown</h3>
              <div className="space-y-2">
                {ratingDistribution.map(({ rating, count, percentage }) => (
                  <div key={rating} className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600 w-8">{rating}★</span>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-yellow-400 h-2 rounded-full"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className="text-sm text-gray-600 w-12">{count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 mb-3">Trip Types</h3>
              <div className="space-y-2">
                {tripTypes.map(type => {
                  const count = reviews.filter(r => r.tripType === type.value).length;
                  return (
                    <div key={type.value} className="flex items-center justify-between">
                      <span className="flex items-center space-x-2">
                        <span>{type.icon}</span>
                        <span className="text-sm text-gray-700">{type.label}</span>
                      </span>
                      <span className="text-sm text-gray-600">{count}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Filters and Sort */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center space-x-4">
              <select
                value={filterRating}
                onChange={(e) => setFilterRating(Number(e.target.value))}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
              >
                <option value={0}>All Ratings</option>
                <option value={5}>5 Stars</option>
                <option value={4}>4 Stars</option>
                <option value={3}>3 Stars</option>
                <option value={2}>2 Stars</option>
                <option value={1}>1 Star</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
              >
                <option value="recent">Most Recent</option>
                <option value="rating">Highest Rated</option>
                <option value="helpful">Most Helpful</option>
              </select>
            </div>

            <button
              onClick={() => setShowReviewForm(true)}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Write a Review
            </button>
          </div>

          {/* Review Form */}
          {showReviewForm && (
            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Write Your Review</h3>
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                {/* Rating */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                  <div className="flex items-center space-x-1">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setReviewForm(prev => ({ ...prev, rating: star }))}
                        className="focus:outline-none"
                      >
                        <Star
                          className={`w-8 h-8 ${
                            star <= reviewForm.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                          } hover:text-yellow-400 transition-colors`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Title and Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Review Title</label>
                    <input
                      type="text"
                      value={reviewForm.title}
                      onChange={(e) => setReviewForm(prev => ({ ...prev, title: e.target.value }))}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                      placeholder="Summarize your experience"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Trip Type</label>
                    <select
                      value={reviewForm.tripType}
                      onChange={(e) => setReviewForm(prev => ({ ...prev, tripType: e.target.value as any }))}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                    >
                      {tripTypes.map(type => (
                        <option key={type.value} value={type.value}>
                          {type.icon} {type.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Review Content</label>
                  <textarea
                    value={reviewForm.content}
                    onChange={(e) => setReviewForm(prev => ({ ...prev, content: e.target.value }))}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                    rows={4}
                    placeholder="Share your experience in detail..."
                    required
                  />
                </div>

                {/* Additional Details */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Room Type</label>
                    <input
                      type="text"
                      value={reviewForm.roomType}
                      onChange={(e) => setReviewForm(prev => ({ ...prev, roomType: e.target.value }))}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., Standard Double"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Stay Duration (nights)</label>
                    <input
                      type="number"
                      value={reviewForm.stayDuration}
                      onChange={(e) => setReviewForm(prev => ({ ...prev, stayDuration: Number(e.target.value) }))}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                      min="1"
                      max="30"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Images</label>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                {/* Tags */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tags</label>
                  <div className="flex flex-wrap gap-2">
                    {availableTags.map(tag => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => handleTagToggle(tag)}
                        className={`px-3 py-1 rounded-full text-sm border transition-colors ${
                          reviewForm.tags.includes(tag)
                            ? 'bg-blue-500 text-white border-blue-500'
                            : 'bg-white text-gray-700 border-gray-300 hover:border-blue-500'
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Image Preview */}
                {reviewForm.images.length > 0 && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Image Preview</label>
                    <div className="flex flex-wrap gap-2">
                      {reviewForm.images.map((file, index) => (
                        <div key={index} className="relative">
                          <img
                            src={URL.createObjectURL(file)}
                            alt={`Preview ${index + 1}`}
                            className="w-20 h-20 object-cover rounded-lg"
                          />
                          <button
                            type="button"
                            onClick={() => removeImage(index)}
                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Form Actions */}
                <div className="flex items-center justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowReviewForm(false)}
                    className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Review'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Reviews List */}
          <div className="space-y-6">
            {filteredReviews.map(review => (
              <div key={review.id} className="border border-gray-200 rounded-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-800">{review.userName}</div>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <div className="flex items-center">
                          {[1, 2, 3, 4, 5].map(star => (
                            <Star
                              key={star}
                              className={`w-4 h-4 ${
                                star <= review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span>•</span>
                        <span>{review.tripType}</span>
                        {review.verified && (
                          <>
                            <span>•</span>
                            <span className="text-blue-600">Verified</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="text-right text-sm text-gray-600">
                    <div>{new Date(review.createdAt).toLocaleDateString()}</div>
                    {review.roomType && <div>{review.roomType}</div>}
                  </div>
                </div>

                <h4 className="font-semibold text-gray-800 mb-2">{review.title}</h4>
                <p className="text-gray-700 mb-4">{review.content}</p>

                {/* Tags */}
                {review.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {review.tags.map(tag => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => markHelpful(review.id, true)}
                      className="flex items-center space-x-1 text-sm text-gray-600 hover:text-blue-600"
                    >
                      <ThumbsUp className="w-4 h-4" />
                      <span>Helpful ({review.helpful})</span>
                    </button>
                    <button
                      onClick={() => markHelpful(review.id, false)}
                      className="flex items-center space-x-1 text-sm text-gray-600 hover:text-red-600"
                    >
                      <ThumbsDown className="w-4 h-4" />
                      <span>Not Helpful ({review.notHelpful})</span>
                    </button>
                  </div>
                  <button className="text-sm text-gray-600 hover:text-red-600">
                    <Flag className="w-4 h-4 inline mr-1" />
                    Report
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredReviews.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              <MessageCircle className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p>No reviews match your current filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HotelReviews;
