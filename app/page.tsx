import ListingsOverview from "./components/shared/listings-overview";
import UsersOverview from "./components/shared/users-overview";
import SalesOverview from "./components/sales-overview";
import FeaturedListings from "./components/shared/featured-listings";

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-5 lg:px-[78px] md:px-8 px-4 lg:py-[27.99px] py-5">
      <div className="flex w-full min-w-0 lg:flex-row flex-col lg:items-stretch gap-5">
        <div className="min-w-0 flex-1">
          <SalesOverview />
        </div>
        <div className="flex lg:w-[407px] w-full min-w-0 lg:flex-col md:flex-row flex-col lg:self-stretch gap-5">
          <div className="min-h-0 flex-1">
            <ListingsOverview />
          </div>
          <div className="min-h-0 flex-1">
            <UsersOverview />
          </div>
        </div>
      </div>
      <FeaturedListings />
    </div>
  );
}
