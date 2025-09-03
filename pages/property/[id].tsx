import { useRouter } from "next/router";
import { PROPERTYLISTINGSAMPLE } from "@/constants";
import { PLACEHOLDER_IMAGE } from "@/constants";
import BookingSection from "@/components/property/BookingSection";
import ReviewSection from "@/components/property/ReviewSection";
import PropertyDetail from "@/components/property/PropertyDetail";

export default function PropertyPage() {
  const router = useRouter();
  const { id } = router.query;
  const property = PROPERTYLISTINGSAMPLE.find((item) => item.name === id);

  if (!property) return <p>Property not found</p>;

  return (
    <div className="container mx-auto px-4 md:px-8 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Left Section: Property Details + Reviews */}
      <div className="lg:col-span-2">
        <PropertyDetail property={property} />
        <ReviewSection reviews={property.reviews} />
      </div>

      {/* Right Section: Booking */}
      <div className="lg:col-span-1">
        <BookingSection price={property.price} />
      </div>
    </div>
  );
}
