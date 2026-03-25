import React, { useState, useEffect } from 'react';
import { Star, User, MessageSquare, CheckCircle2 } from 'lucide-react';
import { useAuthStore } from '../store/auth';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { products } from '../data/products';
import { ALBUM_COMMENTS, STICKER_COMMENTS, BUNDLE_COMMENTS } from '../data/reviewsData';

interface Review {
  id: number;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  isVerified?: boolean;
}

interface ProductReviewsProps {
  productId: string;
}

// Helper to generate random dates within the last 3 months
const getRandomDate = () => {
  const start = new Date();
  start.setMonth(start.getMonth() - 3);
  const end = new Date();
  const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  return date.toISOString().split('T')[0];
};

const NAMES = [
  'Ricardo Mendes', 'Fernanda Lima', 'João Pedro', 'Lucas Oliveira', 'Mariana Costa', 
  'Gustavo Santos', 'Pedro Henrique', 'Gabriel Silva', 'Amanda Pereira', 'Rafael Souza', 
  'Bruno Costa', 'Thiago Almeida', 'Larissa Martins', 'Roberto Ferreira', 'Patricia Lima', 
  'Felipe Santos', 'Eduardo Rocha', 'Camila Alves', 'Juliana Dias', 'Marcelo Vieira'
];

export const ProductReviews: React.FC<ProductReviewsProps> = ({ productId }) => {
  const { user } = useAuthStore();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load reviews based on product category and localStorage
  useEffect(() => {
    const product = products.find(p => p.id === productId);
    let commentsPool = { positive: [], neutral: [], negative: [] };

    if (product) {
      if (product.category === 'album') {
        commentsPool = ALBUM_COMMENTS;
      } else if (product.category === 'sticker') {
        commentsPool = STICKER_COMMENTS;
      } else {
        commentsPool = BUNDLE_COMMENTS;
      }
    } else {
      // Fallback
      commentsPool = { 
        positive: [...ALBUM_COMMENTS.positive, ...STICKER_COMMENTS.positive],
        neutral: [...ALBUM_COMMENTS.neutral, ...STICKER_COMMENTS.neutral],
        negative: [...ALBUM_COMMENTS.negative, ...STICKER_COMMENTS.negative]
      };
    }

    // Generate fake reviews
    const numReviews = Math.floor(Math.random() * 3) + 3; // 3 to 5 reviews
    const generatedReviews: Review[] = [];

    for (let i = 0; i < numReviews; i++) {
      const isPositive = Math.random() > 0.15; // 85% positive, 15% negative/neutral
      let selectedComment = '';
      let selectedRating = 5;

      if (isPositive) {
        selectedComment = commentsPool.positive[Math.floor(Math.random() * commentsPool.positive.length)];
        selectedRating = Math.random() > 0.3 ? 5 : 4; // Mostly 5, some 4
      } else {
        const isNeutral = Math.random() > 0.5;
        if (isNeutral) {
          selectedComment = commentsPool.neutral[Math.floor(Math.random() * commentsPool.neutral.length)];
          selectedRating = 3;
        } else {
          selectedComment = commentsPool.negative[Math.floor(Math.random() * commentsPool.negative.length)];
          selectedRating = Math.floor(Math.random() * 2) + 1; // 1 or 2
        }
      }

      generatedReviews.push({
        id: i + 1000, // Offset ID to avoid collision with user reviews
        userName: NAMES[Math.floor(Math.random() * NAMES.length)],
        rating: selectedRating,
        comment: selectedComment,
        date: getRandomDate(),
        isVerified: Math.random() > 0.3 // 70% chance of verified purchase badge
      });
    }

    // Load user reviews from localStorage
    const storedReviews = localStorage.getItem('user_reviews');
    let userReviews: Review[] = [];
    if (storedReviews) {
      const parsed = JSON.parse(storedReviews);
      // Filter reviews for this product
      userReviews = parsed.filter((r: any) => r.productId === productId);
    }

    // Combine and sort
    const allReviews = [...userReviews, ...generatedReviews].sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    setReviews(allReviews);
  }, [productId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      const newReview: Review = {
        id: Date.now(),
        userName: user.name || 'Usuário',
        rating,
        comment,
        date: new Date().toISOString().split('T')[0],
        isVerified: true
      };

      // Save to localStorage
      const storedReviews = localStorage.getItem('user_reviews');
      let allUserReviews = storedReviews ? JSON.parse(storedReviews) : [];
      allUserReviews.push({ ...newReview, productId });
      localStorage.setItem('user_reviews', JSON.stringify(allUserReviews));

      setReviews([newReview, ...reviews]);
      setComment('');
      setRating(5);
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="mt-16 border-t-2 border-gray-100 dark:border-gray-800 pt-12">
      <h2 className="font-display font-bold text-3xl text-gray-900 dark:text-white mb-8 uppercase flex items-center gap-3">
        <MessageSquare className="w-8 h-8 text-yellow-500" />
        Avaliações dos Clientes
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Reviews List */}
        <div className="lg:col-span-7 space-y-6">
          {reviews.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400 italic">Nenhuma avaliação ainda. Seja o primeiro a avaliar!</p>
          ) : (
            reviews.map((review) => (
              <motion.div 
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gray-50 dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-200 dark:bg-gray-800 rounded-full flex items-center justify-center text-gray-500 dark:text-gray-400 font-bold uppercase">
                      {review.userName.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-gray-900 dark:text-white">{review.userName}</h4>
                        {review.isVerified && (
                          <span className="flex items-center text-[10px] bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-0.5 rounded-full font-bold uppercase tracking-wide border border-green-200 dark:border-green-800">
                            <CheckCircle2 className="w-3 h-3 mr-1" />
                            Compra Verificada
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {new Date(review.date).toLocaleDateString('pt-BR')}
                      </span>
                    </div>
                  </div>
                  <div className="flex text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'text-gray-300 dark:text-gray-700'}`} 
                      />
                    ))}
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{review.comment}</p>
              </motion.div>
            ))
          )}
        </div>

        {/* Review Form */}
        <div className="lg:col-span-5">
          <div className="bg-white dark:bg-gray-900 p-8 rounded-xl border-2 border-gray-900 dark:border-gray-700 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.1)]">
            <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-6 uppercase">
              Deixe sua avaliação
            </h3>

            {user ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 uppercase">
                    Sua Nota
                  </label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="focus:outline-none transition-transform hover:scale-110"
                      >
                        <Star 
                          className={`w-8 h-8 ${star <= rating ? 'text-yellow-500 fill-current' : 'text-gray-300 dark:text-gray-700'}`} 
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 uppercase">
                    Seu Comentário
                  </label>
                  <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    required
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all resize-none"
                    placeholder="Conte o que você achou do produto..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 py-3 font-bold uppercase hover:bg-yellow-500 hover:text-gray-900 dark:hover:bg-yellow-500 dark:hover:text-gray-900 transition-all border-2 border-gray-900 dark:border-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Enviando...' : 'Enviar Avaliação'}
                </button>
              </form>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Você precisa estar logado para avaliar este produto.
                </p>
                <Link
                  to="/login"
                  className="inline-block px-8 py-3 bg-yellow-500 text-gray-900 font-bold uppercase hover:bg-yellow-400 transition-colors border-2 border-gray-900 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                >
                  Fazer Login
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
