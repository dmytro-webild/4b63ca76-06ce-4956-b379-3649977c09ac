"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FeatureCardTwentyThree from '@/components/sections/feature/FeatureCardTwentyThree';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import ProductCatalog from '@/components/ecommerce/productCatalog/ProductCatalog';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="mediumLarge"
        sizing="medium"
        background="blurBottom"
        cardStyle="glass-depth"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Menu",
          id: "#menu",
        },
        {
          name: "Reviews",
          id: "#reviews",
        },
        {
          name: "Gallery",
          id: "#gallery",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Saloon 7"
    />
  </div>

  <div id="home" data-section="home">
      <HeroCentered
      background={{
        variant: "plain",
      }}
      title="Oklahoma City’s Favorite Country Bar & Grill"
      description="Cold drinks, killer burgers, karaoke nights, dancing, pool tables, and unforgettable nights."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/old-wooden-wall-background-with-shelves-old-coffee-cup_1150-6333.jpg",
          alt: "country bar interior warm lighting",
        },
        {
          src: "http://img.b2bpic.net/free-photo/high-angle-people-making-music_23-2151169659.jpg",
          alt: "people dancing country bar",
        },
        {
          src: "http://img.b2bpic.net/free-photo/cocktail-refreshment-neo-futuristic-style_23-2151370270.jpg",
          alt: "delicious burger and fries",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-microphone-concert-stage-with-beautiful-lighting_169016-11073.jpg",
          alt: "neon sign bar open",
        },
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-young-women-having-fun-together_329181-15589.jpg",
          alt: "Beautiful young women having fun together",
        },
      ]}
      avatarText="Join the fun at Saloon 7!"
      buttons={[
        {
          text: "View Menu",
          href: "#menu",
        },
        {
          text: "Get Directions",
          href: "#contact",
        },
        {
          text: "Book a Table",
          href: "#contact",
        },
      ]}
      marqueeItems={[
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/long-mirror-dance-studio_23-2148169365.jpg",
          alt: "country bar interior cinematic",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/couple-singing-together-country-music_23-2149524094.jpg",
          alt: "dance floor country music",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/view-alcoholic-beverage-with-cbd-oil-infusion_23-2150762274.jpg",
          alt: "gourmet burger beer",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/annoyed-female-performer-getting-her-vocals-wrong-pre-show-rehearsal_482257-114731.jpg",
          alt: "pool tables country bar",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/bartender-with-tattoo_23-2147681044.jpg",
          alt: "neon lights bar interior",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/top-view-foamy-cocktail-garnished-with-rose-petal-pieces-egg-shells_140725-5125.jpg",
          alt: "happy hour cocktails bar",
        },
      ]}
      marqueeSpeed={40}
      showMarqueeCard={false}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          id: "feature-happy-hour",
          title: "Happy Hour Daily",
          tags: [
            "1PM–7PM",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-man-s-hand-pouring-drink-glasses-wooden-table_23-2147891177.jpg",
          imageAlt: "happy hour drinks specials",
        },
        {
          id: "feature-karaoke",
          title: "Live Karaoke Nights",
          tags: [
            "Sing Your Heart Out",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/young-adults-having-fun-open-mic_23-2149501519.jpg",
          imageAlt: "karaoke night stage microphone",
        },
        {
          id: "feature-games",
          title: "Pool Tables & Darts",
          tags: [
            "Challenge Friends",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/meeting-young-people-nightclub_329181-1902.jpg",
          imageAlt: "pool table bar game",
        },
        {
          id: "feature-dance",
          title: "Country Music & Dance Floor",
          tags: [
            "Two-Step All Night",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/persons-having-fun-dance-party-nightclub_482257-84181.jpg",
          imageAlt: "country music band live",
        },
        {
          id: "feature-food",
          title: "Burgers & Bar Food",
          tags: [
            "Killer Bites",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-delicious-american-hamburger_23-2149637287.jpg",
          imageAlt: "juicy burger fries beer",
        },
        {
          id: "feature-lgbtq",
          title: "LGBTQ+ Friendly Atmosphere",
          tags: [
            "Everyone Welcome",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/flag-rainbow-colors-with-gay-couple_23-2148457272.jpg",
          imageAlt: "rainbow flag friendly bar",
        },
        {
          id: "feature-weekend",
          title: "Weekend Party Vibe",
          tags: [
            "Unforgettable Fun",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-happy-friends-pub_23-2148872462.jpg",
          imageAlt: "weekend party atmosphere bar",
        },
        {
          id: "feature-social",
          title: "Social Gatherings",
          tags: [
            "Meet New Friends",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/group-men-spending-weekend-pub_329181-18358.jpg",
          imageAlt: "late night bar atmosphere",
        },
        {
          id: "feature-drinks",
          title: "Crafted Beverages",
          tags: [
            "Cold & Refreshing",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-mason-jars-with-berries-kiwi_23-2148233340.jpg",
          imageAlt: "cold drinks bar counter",
        },
        {
          id: "feature-experience",
          title: "An Authentic OKC Experience",
          tags: [
            "More Than Just a Bar",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/multiracial-women-drinking-party_1098-22143.jpg",
          imageAlt: "unforgettable nights bar",
        },
      ]}
      title="Your Ultimate Nightlife Destination"
      description="Saloon 7 offers a vibrant blend of entertainment, delicious food, and friendly atmosphere right here in Oklahoma City."
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={false}
      title="About Saloon 7: Oklahoma City's Heartbeat of Fun"
      description="Saloon 7 stands as a cherished local favorite in Oklahoma City, renowned for its unbeatable combination of friendly bartenders, a laid-back country atmosphere, and a buzzing nightlife. We're the go-to spot for affordable drinks, mouth-watering burgers, and vibrant karaoke nights that turn strangers into friends. Whether you're here to dance the night away to country tunes, challenge pals at the pool table, or simply unwind with a cold beer, Saloon 7 promises a good time, every time. It’s where memories are made and good times are guaranteed."
      imageSrc="http://img.b2bpic.net/free-photo/medium-shot-bartender-preparing-drink_23-2150494240.jpg"
      imageAlt="friendly bartender serving drinks"
    />
  </div>

  <div id="reviews" data-section="reviews">
      <TestimonialCardFifteen
      useInvertedBackground={true}
      testimonial="Our customers love the vibrant atmosphere, delicious food, and friendly staff. Hear what they have to say about their unforgettable experiences at Saloon 7!"
      rating={4.5}
      author="Based on 82 reviews"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/male-local-traveler-with-camera_23-2149016703.jpg",
          alt: "happy customer avatar smiling woman",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-man-sitting-office_23-2147785102.jpg",
          alt: "man avatar professional smile",
        },
        {
          src: "http://img.b2bpic.net/free-photo/attractive-young-woman-with-charming-smile-feeling-happy-free-after-graduating-university-relaxing-cafe-waiting-food-making-plans-future-ginger-woman-having-rest-indoors_273609-481.jpg",
          alt: "woman smiling close up portrait",
        },
        {
          src: "http://img.b2bpic.net/free-photo/bearded-man-brown-suit-looking-up-confused-puzzled_141793-111745.jpg",
          alt: "man with beard avatar casual",
        },
        {
          src: "http://img.b2bpic.net/free-photo/sommelier-tasting-red-wine-close-up-portrait-elegant-woman-with-red-lips-lady-holding-glass-with-red-wine-looking-camera_1157-42117.jpg",
          alt: "young woman smiling avatar",
        },
      ]}
      ratingAnimation="slide-up"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="two-columns-alternating-heights"
      useInvertedBackground={false}
      products={[
        {
          id: "burger-classic",
          name: "The Saloon Burger",
          price: "$12.99",
          variant: "Classic Beef Patty",
          imageSrc: "http://img.b2bpic.net/free-photo/big-sandwich-hamburger-burger-with-beef-cheese-tomato-fried-bacon_2829-14048.jpg",
          imageAlt: "gourmet bacon cheeseburger",
        },
        {
          id: "beer-craft",
          name: "Craft Brew Selection",
          price: "$6.00",
          variant: "Local & Imported",
          imageSrc: "http://img.b2bpic.net/free-photo/pints-draught-beer-macro_53876-18230.jpg",
          imageAlt: "craft beer pint frothy head",
        },
        {
          id: "cocktail-signature",
          name: "Whiskey Road",
          price: "$10.50",
          variant: "Signature Cocktail",
          imageSrc: "http://img.b2bpic.net/free-photo/bartender-preparing-refreshing-cocktail_23-2148176842.jpg",
          imageAlt: "signature cocktail whiskey amber",
        },
        {
          id: "snack-happyhour",
          name: "Happy Hour Sampler",
          price: "$14.99",
          variant: "Wings, Rings, & Fries",
          imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-fried-chicken-nuggets-with-three-sauces_23-2148646578.jpg",
          imageAlt: "happy hour appetizers platter",
        },
        {
          id: "snack-loaded",
          name: "Loaded Nachos",
          price: "$9.75",
          variant: "Spicy & Cheesy",
          imageSrc: "http://img.b2bpic.net/free-photo/assorted-pickles-vegetables-placed-three-white-bowls_2831-9330.jpg",
          imageAlt: "crispy onion rings bowl",
        },
        {
          id: "drink-shots",
          name: "Round of Shots",
          price: "$8.00",
          variant: "Your Choice",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-shot-glass-bottles-filled-with-unknown-transparent-liquids_181624-8276.jpg",
          imageAlt: "shot glasses bartender pouring",
        },
      ]}
      title="Killer Burgers & Cold Brews"
      description="Indulge in our classic bar food favorites and discover a wide selection of drinks perfect for any mood."
    />
  </div>

  <div id="gallery" data-section="gallery">
      <ProductCatalog
      layout="section"
      products={[
        {
          id: "gallery-item-1",
          name: "Rustic Bar Vibes",
          price: "",
          rating: 0,
          imageSrc: "http://img.b2bpic.net/free-photo/cowboy-background-concept_23-2149396019.jpg",
          imageAlt: "saloon bar interior drinks",
        },
        {
          id: "gallery-item-2",
          name: "Dance Floor Energy",
          price: "",
          rating: 0,
          imageSrc: "http://img.b2bpic.net/free-photo/nightlife-people-having-fun-bars-clubs_23-2149088578.jpg",
          imageAlt: "people dancing on dance floor",
        },
        {
          id: "gallery-item-3",
          name: "Delicious Bites",
          price: "",
          rating: 0,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-friends-eating-funny-way_23-2150269632.jpg",
          imageAlt: "burger and beer combo",
        },
        {
          id: "gallery-item-4",
          name: "Games & Fun",
          price: "",
          rating: 0,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-young-friends-having-fun-while-playing-pool-game_329181-15476.jpg",
          imageAlt: "pool tables game in bar",
        },
        {
          id: "gallery-item-5",
          name: "Live Music Atmosphere",
          price: "",
          rating: 0,
          imageSrc: "http://img.b2bpic.net/free-photo/young-adults-having-fun-open-mic_23-2149501504.jpg",
          imageAlt: "live music band on stage",
        },
        {
          id: "gallery-item-6",
          name: "Neon Night Glow",
          price: "",
          rating: 0,
          imageSrc: "http://img.b2bpic.net/free-photo/person-choosing-where-they-work-from-hybrid-working-model_23-2149483824.jpg",
          imageAlt: "neon lights bar signs",
        },
        {
          id: "gallery-item-7",
          name: "Happy Customers",
          price: "",
          rating: 0,
          imageSrc: "http://img.b2bpic.net/free-photo/senior-man-calling-waiter-restaurant_23-2149316803.jpg",
          imageAlt: "customers laughing social bar",
        },
      ]}
      searchPlaceholder="Search gallery..."
      emptyMessage="No gallery items found."
      title="Moments at Saloon 7"
      description="Explore our vibrant photo gallery showcasing the best of Saloon 7, from lively dance nights to delicious food and fun games."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Visit Us Today!"
      title="Find Saloon 7: Your OKC Hotspot"
      description="Experience the best of Oklahoma City's nightlife at Saloon 7. We're open daily for good times, great food, and unforgettable entertainment. Call us to reserve your spot or drop by! \n\n**Address:** 4120 Newcastle Rd, Oklahoma City, OK 73119 \n**Phone:** +1 405-900-6880 \n**Hours:** Open Daily, Happy Hour: 1PM–7PM, Late Night: until 2AM"
      buttons={[
        {
          text: "Get Directions",
          href: "https://www.google.com/maps/search/Saloon+7+4120+Newcastle+Rd,+Oklahoma+City,+OK+73119",
        },
        {
          text: "Call Us Now",
          href: "tel:+14059006880",
        },
        {
          text: "Book a Table",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Quick Links",
          items: [
            {
              label: "Home",
              href: "#home",
            },
            {
              label: "Features",
              href: "#features",
            },
            {
              label: "Menu",
              href: "#menu",
            },
            {
              label: "Gallery",
              href: "#gallery",
            },
            {
              label: "Contact Us",
              href: "#contact",
            },
          ],
        },
        {
          title: "Connect",
          items: [
            {
              label: "Facebook",
              href: "https://facebook.com/saloon7okc",
            },
            {
              label: "Instagram",
              href: "https://instagram.com/saloon7okc",
            },
            {
              label: "Yelp",
              href: "https://yelp.com/saloon7okc",
            },
          ],
        },
        {
          title: "Contact Info",
          items: [
            {
              label: "4120 Newcastle Rd, Oklahoma City, OK 73119",
              href: "https://www.google.com/maps/search/Saloon+7+4120+Newcastle+Rd,+Oklahoma+City,+OK+73119",
            },
            {
              label: "+1 405-900-6880",
              href: "tel:+14059006880",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 Saloon 7. All rights reserved."
      bottomRightText="Good drinks. Good people. Good times."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
