import Map "mo:core/Map";
import List "mo:core/List";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Int "mo:core/Int";
import Nat "mo:core/Nat";
import Float "mo:core/Float";
import Principal "mo:core/Principal";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";

actor {
  include MixinStorage();

  // Types
  type Product = {
    id : Text;
    name : Text;
    description : Text;
    price : Nat;
    category : Category;
    images : [Storage.ExternalBlob];
    isLimitedStock : Bool;
    isBestSeller : Bool;
    stock : Nat;
    createdAt : Time.Time;
  };

  type Category = {
    #mens;
    #womens;
    #unisex;
  };

  module Product {
    public func compareByPrice(p1 : Product, p2 : Product) : Order.Order {
      Nat.compare(p1.price, p2.price);
    };
  };

  type Review = {
    reviewer : Text;
    rating : Nat;
    comment : Text;
    timestamp : Time.Time;
  };

  type Discount = {
    id : Text;
    description : Text;
    percentage : Nat;
    active : Bool;
  };

  type CartItem = {
    productId : Text;
    quantity : Nat;
  };

  module CartItem {
    public func compare(cartItem1 : CartItem, cartItem2 : CartItem) : Order.Order {
      Text.compare(cartItem1.productId, cartItem2.productId);
    };

    public func compareByProductId(cartItem1 : CartItem, cartItem2 : CartItem) : Order.Order {
      Text.compare(cartItem1.productId, cartItem2.productId);
    };
  };

  // Storage
  let products = Map.empty<Text, Product>();
  let reviews = Map.empty<Text, List.List<Review>>();
  let discounts = Map.empty<Text, Discount>();

  // Product management
  public shared ({ caller }) func addProduct(
    id : Text,
    name : Text,
    description : Text,
    price : Nat,
    category : Category,
    images : [Storage.ExternalBlob],
    isLimitedStock : Bool,
    isBestSeller : Bool,
    stock : Nat,
  ) : async () {
    let product : Product = {
      id;
      name;
      description;
      price;
      category;
      images;
      isLimitedStock;
      isBestSeller;
      stock;
      createdAt = Time.now();
    };
    products.add(id, product);
  };

  public query ({ caller }) func getProduct(id : Text) : async Product {
    switch (products.get(id)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) { product };
    };
  };

  public query ({ caller }) func getProductsByCategory(category : Category) : async [Product] {
    let filtered = products.values().toArray().filter(
      func(p) { p.category == category }
    );
    filtered;
  };

  // Reviews
  public shared ({ caller }) func addReview(productId : Text, reviewer : Text, rating : Nat, comment : Text) : async () {
    let review : Review = {
      reviewer;
      rating;
      comment;
      timestamp = Time.now();
    };

    let reviewList = switch (reviews.get(productId)) {
      case (null) { List.empty<Review>() };
      case (?existing) { existing };
    };
    reviewList.add(review);
    reviews.add(productId, reviewList);
  };

  public query ({ caller }) func getProductReviews(productId : Text) : async [Review] {
    switch (reviews.get(productId)) {
      case (null) { [] };
      case (?reviewList) { reviewList.toArray() };
    };
  };

  public shared ({ caller }) func addDiscount(id : Text, description : Text, percentage : Nat) : async () {
    let discount : Discount = {
      id;
      description;
      percentage;
      active = true;
    };
    discounts.add(id, discount);
  };

  public query ({ caller }) func getActiveDiscounts() : async [Discount] {
    let filtered = discounts.values().toArray().filter(
      func(d) { d.active }
    );
    filtered;
  };

  // Recommendations
  public query ({ caller }) func getRecommendedProducts(productId : Text) : async [Product] {
    products.values().toArray();
  };

  // Cart
  public query ({ caller }) func calculateTotal(cart : [CartItem]) : async Nat {
    var total = 0;
    for (cartItem in cart.values()) {
      if (cartItem.quantity != 0) {
        switch (products.get(cartItem.productId)) {
          case (null) {};
          case (?product) {
            total += product.price * cartItem.quantity;
          };
        };
      };
    };
    total;
  };
};
