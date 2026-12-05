const express = require("express");
const path = require("path");
const app = express();

// सुरुवातीचा डेटा इम्पोर्ट करा (let वापरला आहे जेणेकरून नवीन वस्तू जोडता येतील)
let products = require("./data");
let cart = []; // युजरची कार्ट

// १. सेटिंग्ज आणि मिडलवेअर (Middlewares)
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true })); // फॉर्मचा डेटा वाचण्यासाठी
app.use(express.json());

// २. होम पेज राउट (सर्च आणि कॅटेगरी फिल्टर बॅकएंड लॉजिकसह)
app.get("/", (req, res) => {
  const { category, search } = req.query;
  let result = products;

  // कॅटेगरीनुसार फिल्टर
  if (category) {
    result = result.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase(),
    );
  }

  // सर्च बारमधून नावानुसार शोधणे
  if (search) {
    result = result.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase()),
    );
  }

  res.render("home", {
    products: result,
    cartCount: cart.length,
    searchQuery: search || "",
  });
});

// ३. नवीन प्रॉडक्ट जोडण्याचे पेज (Admin Form दाखवणे)
app.get("/add-product", (req, res) => {
  res.render("add", { cartCount: cart.length });
});

// ४. नवीन प्रॉडक्ट सेव्ह करणे (POST Backend Logic)
app.post("/add-product", (req, res) => {
  const { name, category, price, img } = req.body;

  const newProduct = {
    id: products.length + 1,
    name: name,
    category: category.toLowerCase(),
    price: parseInt(price),
    img: img || "https://placeholder.com",
  };

  products.push(newProduct); // डेटाबेसमध्ये नवीन वस्तू जोडली
  res.redirect("/"); // पुन्हा मुख्य पेजवर पाठवा
});

// ५. कार्टमध्ये वस्तू जोडणे (Add to Cart)
app.post("/cart/add/:id", (req, res) => {
  const productId = parseInt(req.params.id);
  const product = products.find((p) => p.id === productId);

  if (product) {
    // प्रत्येक कार्ट आयटमला युनिक cartId देऊया जेणेकरून डिलीट करणे सोपे जाईल
    cart.push({ ...product, cartId: Date.now() + Math.random() });
  }
  res.redirect("/");
});

// ६. कार्ट पेज दाखवणे (View Cart)
app.get("/cart", (req, res) => {
  const totalAmount = cart.reduce((sum, item) => sum + item.price, 0);
  res.render("cart", { cart, totalAmount });
});

// ७. कार्टमधून वस्तू काढून टाकणे (Remove Item Logic)
app.post("/cart/remove/:cartId", (req, res) => {
  const cartId = parseFloat(req.params.cartId);
  cart = cart.filter((item) => item.cartId !== cartId);
  res.redirect("/cart");
});

// ८. ऑर्डर पूर्ण करणे (Checkout Logic)
app.post("/cart/checkout", (req, res) => {
  cart = []; // ऑर्डर झाल्यावर कार्ट रिकामी करा
  res.send(`
    <div style="text-align:center; margin-top:100px; font-family:Arial;">
      <h1 style="color:green;">🎉 तुमची ऑर्डर यशस्वीरित्या बुक झाली आहे!</h1>
      <p>खरेदी केल्याबद्दल धन्यवाद.</p>
      <a href="/" style="padding:10px 20px; background:#2874f0; color:white; text-decoration:none; border-radius:5px;">पुन्हा शॉपिंग करा</a>
    </div>
  `);
});

app.listen(3000, () => {
  console.log("✅ संपूर्ण बॅकएंड सर्व्हर सुरू झाला आहे: http://localhost:3000");
});
