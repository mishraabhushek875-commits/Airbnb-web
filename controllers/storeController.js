const Home = require("../models/home");
const Favourite = require("../models/favourite");


exports.getIndex = (req, res, next) => {
  Home.find()
    .then(registeredHomes => {
      res.render('store/index', {
        registeredHomes: registeredHomes,
        pageTitle: 'Airbnb Homes',
        currentPage: 'home'
      });
    })
    .catch(err => {
      console.log(err);
    });
};


exports.getHomes = (req, res, next) => {
  Home.find().then(registeredHomes => {
    res.render('store/home-list', {
      registeredHomes: registeredHomes,
      pageTitle: 'Homes List',
      currentPage: 'Home'
    })
  });

};

exports.getBookings = (req, res, next) => {
  res.render('store/booking', {
    pageTitle: 'My Bookings',
    currentPage: 'Bookings'
  })

};
exports.getFavouriteList = (req, res, next) => {
  Favourite.find()
  .populate('houseId')
  .then((favourites)=>{
    const favouriteHomes=favourites.map((fav)=>fav.houseId).filter(home=>home!==null);
     res.render('store/favourite-list', {
      pageTitle: 'Your Favourites',
      favouriteHomes: favouriteHomes,
      currentPage:"favourites",
    });

  });


   
  };
  

exports.postAddToFavourite = (req, res, next) => {
  const homeId = req.body.id;
  Favourite.findOne({houseId:homeId}).then((fav)=>{
    if (fav){
      console.log("Already Marked as favourites")
    } else {
      fav=new Favourite({houseId:homeId});
      fav.save().then((result)=>{
        console.log("Fav added",result);
      });
    }
    res.redirect("/favourites");
  }).catch(err=>{

    console.log("error while markeing as  Favourite",err);
  });

  
};

exports.postRemoveFromFavourite = (req, res, next) => {
  const homeId = req.params.homeId;

  Favourite.findOneAndDelete({houseId:homeId})
    .then(result => {
      console.log("favourites removed ", result)
    })
    .catch(err => {
      console.log('Error while removing from Favourites', err);
    }).finally(() => {
      res.redirect("/favourites");

    });
};



exports.getHomeDetails = (req, res, next) => {
  const homeId = req.params.homeId;

  Home.findById(homeId).then(home => {
    if (!home) {
      console.log("Home not Found");
      res.redirect("/homes");
    } else {
      res.render('store/home-detail', {
        home: home,
        pageTitle: 'Home Details',
        currentPage: 'Home'
      });
    }


  });
};



