import React, { useEffect, useState } from "react";
import {
  ShoppingCart,
  Heart,
  Share2,
  Star,
  Minus,
  Plus,
  Truck,
  Shield,
  RotateCcw,
} from "lucide-react";
import useGetParams from "../hook/useGetParams";
import api from "../config/api";

interface Product {
  id: number;
  name: string;
  description: string;
  brand: string;
  category: string;
  price: number;
  imageUrl: string;
}

export default function ProductDetailPage() {
  // dùng customer hook để lấy id sản phẩm từ url
  const [product, setProduct] = useState({});
  const { id } = useGetParams();
  console.log(id);
  const fetchProductById = async () => {
    if (id != null) {
      const { data } = await api.get(`/product/${id}`);
      setProduct(data.result);
      setSelectedImage(data.result.imageUrl);
    }
  };
  useEffect(() => {
    fetchProductById();
  }, []);

  const [quantity, setQuantity] = useState<number>(1);
  const [isFavorite, setIsFavorite] = useState<boolean>(false);
  const [selectedImage, setSelectedImage] = useState<string>(product?.imageUrl);
  const [activeTab, setActiveTab] = useState<
    "description" | "specifications" | "reviews"
  >("description");

  const productImages = [
    product?.imageUrl,
    "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&h=800&fit=crop",
    "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=800&h=800&fit=crop",
    "https://images.unsplash.com/photo-1491927570842-0261e477d937?w=800&h=800&fit=crop",
  ];

  const handleQuantityChange = (type: "increase" | "decrease"): void => {
    if (type === "increase") {
      setQuantity((prev) => prev + 1);
    } else if (type === "decrease" && quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleAddToCart = (): void => {
    alert(`Đã thêm ${quantity} sản phẩm vào giỏ hàng!`);
  };

  const handleBuyNow = (): void => {
    alert("Chuyển đến trang thanh toán...");
  };

  const handleShare = (): void => {
    alert("Chia sẻ sản phẩm");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800">ProductStore</h1>
          <div className="flex items-center gap-4">
            <button className="relative p-2 hover:bg-gray-100 rounded-full">
              <Heart className="w-6 h-6 text-gray-600" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                3
              </span>
            </button>
            <button className="relative p-2 hover:bg-gray-100 rounded-full">
              <ShoppingCart className="w-6 h-6 text-gray-600" />
              <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                5
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span className="hover:text-blue-600 cursor-pointer">Trang chủ</span>
          <span>/</span>
          <span className="hover:text-blue-600 cursor-pointer">
            {product?.category}
          </span>
          <span>/</span>
          <span className="text-gray-900 font-medium">{product?.name}</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative bg-white rounded-2xl shadow-lg overflow-hidden aspect-square">
              <img
                src={selectedImage}
                alt={product?.name}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className="absolute top-4 right-4 bg-white p-3 rounded-full shadow-lg hover:scale-110 transition-transform"
              >
                <Heart
                  className={`w-6 h-6 ${
                    isFavorite ? "fill-red-500 text-red-500" : "text-gray-400"
                  }`}
                />
              </button>
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-4">
              {productImages.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(img)}
                  className={`relative bg-white rounded-lg overflow-hidden aspect-square border-2 transition-all ${
                    selectedImage === img
                      ? "border-blue-600 shadow-md"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <img
                    src={img}
                    alt={`Product ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold">
                  {product?.brand}
                </span>
                <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm">
                  {product?.category}
                </span>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {product?.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < 4
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-gray-600">4.8 (128 đánh giá)</span>
                <span className="text-gray-400">|</span>
                <span className="text-gray-600">Đã bán 1.2k</span>
              </div>
            </div>

            {/* Price */}
            <div className="bg-gray-50 p-6 rounded-xl">
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold text-blue-600">
                  {product?.price}
                </span>
                <span className="text-xl text-gray-400 line-through">
                  {product?.price * 1.3}
                </span>
                <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  -23%
                </span>
              </div>
            </div>

            {/* Quantity */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Số lượng
              </label>
              <div className="flex items-center gap-4">
                <div className="flex items-center border-2 border-gray-200 rounded-lg">
                  <button
                    onClick={() => handleQuantityChange("decrease")}
                    className="p-3 hover:bg-gray-100 transition-colors"
                  >
                    <Minus className="w-5 h-5 text-gray-600" />
                  </button>
                  <span className="px-6 font-semibold text-lg">{quantity}</span>
                  <button
                    onClick={() => handleQuantityChange("increase")}
                    className="p-3 hover:bg-gray-100 transition-colors"
                  >
                    <Plus className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
                <span className="text-gray-600">Còn lại: 247 sản phẩm</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-blue-600 text-white py-4 px-6 rounded-xl font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30"
              >
                <ShoppingCart className="w-5 h-5" />
                Thêm vào giỏ
              </button>
              <button
                onClick={handleBuyNow}
                className="flex-1 bg-orange-500 text-white py-4 px-6 rounded-xl font-semibold hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/30"
              >
                Mua ngay
              </button>
              <button
                onClick={handleShare}
                className="bg-gray-100 text-gray-700 py-4 px-6 rounded-xl hover:bg-gray-200 transition-colors"
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t">
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Truck className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="font-semibold text-sm">Miễn phí vận chuyển</p>
                  <p className="text-xs text-gray-600">Đơn từ 500k</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-3 rounded-lg">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-sm">Bảo hành 12 tháng</p>
                  <p className="text-xs text-gray-600">Chính hãng</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-purple-100 p-3 rounded-lg">
                  <RotateCcw className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="font-semibold text-sm">Đổi trả 30 ngày</p>
                  <p className="text-xs text-gray-600">Miễn phí</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8">
          {/* Tab Headers */}
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab("description")}
              className={`px-6 py-3 font-semibold transition-colors ${
                activeTab === "description"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Mô tả sản phẩm
            </button>
            <button
              onClick={() => setActiveTab("specifications")}
              className={`px-6 py-3 font-semibold transition-colors ${
                activeTab === "specifications"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Thông số kỹ thuật
            </button>
            <button
              onClick={() => setActiveTab("reviews")}
              className={`px-6 py-3 font-semibold transition-colors ${
                activeTab === "reviews"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Đánh giá (128)
            </button>
          </div>

          {/* Tab Content */}
          <div className="py-8">
            {activeTab === "description" && (
              <div className="prose max-w-none">
                <p className="text-gray-700 leading-relaxed text-lg">
                  {product?.description}
                </p>
                <div className="mt-6 space-y-4">
                  <h3 className="text-xl font-bold text-gray-900">
                    Tính năng nổi bật:
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-3">
                      <span className="text-blue-600 mt-1">✓</span>
                      <span>
                        Chất lượng âm thanh Hi-Res với độ phân giải cao
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-600 mt-1">✓</span>
                      <span>Công nghệ chống ồn chủ động ANC thế hệ mới</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-600 mt-1">✓</span>
                      <span>Pin sử dụng liên tục lên đến 40 giờ</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-600 mt-1">✓</span>
                      <span>Kết nối Bluetooth 5.3 ổn định, không độ trễ</span>
                    </li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === "specifications" && (
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex justify-between py-3 border-b">
                    <span className="font-semibold text-gray-700">
                      Thương hiệu:
                    </span>
                    <span className="text-gray-900">{product?.brand}</span>
                  </div>
                  <div className="flex justify-between py-3 border-b">
                    <span className="font-semibold text-gray-700">
                      Danh mục:
                    </span>
                    <span className="text-gray-900">{product?.category}</span>
                  </div>
                  <div className="flex justify-between py-3 border-b">
                    <span className="font-semibold text-gray-700">
                      Kết nối:
                    </span>
                    <span className="text-gray-900">
                      Bluetooth 5.3, AUX 3.5mm
                    </span>
                  </div>
                  <div className="flex justify-between py-3 border-b">
                    <span className="font-semibold text-gray-700">
                      Thời lượng pin:
                    </span>
                    <span className="text-gray-900">40 giờ</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between py-3 border-b">
                    <span className="font-semibold text-gray-700">
                      Trọng lượng:
                    </span>
                    <span className="text-gray-900">250g</span>
                  </div>
                  <div className="flex justify-between py-3 border-b">
                    <span className="font-semibold text-gray-700">
                      Chống nước:
                    </span>
                    <span className="text-gray-900">IPX4</span>
                  </div>
                  <div className="flex justify-between py-3 border-b">
                    <span className="font-semibold text-gray-700">
                      Bảo hành:
                    </span>
                    <span className="text-gray-900">12 tháng</span>
                  </div>
                  <div className="flex justify-between py-3 border-b">
                    <span className="font-semibold text-gray-700">
                      Xuất xứ:
                    </span>
                    <span className="text-gray-900">USA</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="space-y-6">
                {[1, 2, 3].map((review) => (
                  <div key={review} className="border-b pb-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                        A
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-gray-900">
                            Nguyễn Văn A
                          </h4>
                          <span className="text-sm text-gray-500">
                            2 ngày trước
                          </span>
                        </div>
                        <div className="flex items-center mb-2">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className="w-4 h-4 fill-yellow-400 text-yellow-400"
                            />
                          ))}
                        </div>
                        <p className="text-gray-700 leading-relaxed">
                          Sản phẩm rất tuyệt vời, chất lượng âm thanh xuất sắc.
                          Đeo rất êm, pin trâu. Đáng đồng tiền bát gạo. Sẽ giới
                          thiệu cho bạn bè!
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
