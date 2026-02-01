const Home = require("../models/home");


exports.getAddHome = (req, res, next) => {
  res.render('host/edit-home', {
    pageTitle: 'Add Home to airbnb',
    currentPage: 'AddHome',
    editing: false,
  });
};

exports.getEditHome = (req, res, next) => {
  const homeId = req.params.homeId;
  const editing = req.query.editing;

  Home.findById(homeId)
    .then(home => {
      if (!home) {
        console.log("home not found for editing.");
        return res.redirect("/host/host-home-list");
      }

      res.render("host/edit-home", {
        home: home,
        pageTitle: 'Edit your Home',
        currentPage: 'host-homes',
        editing: editing,
      });
    })
    .catch(err => console.log(err));
};

exports.getHostHomes = (req, res, next) => {
  Home.find()
    .then(registeredHomes => {
      res.render('host/host-home-list', {
        registeredHomes: registeredHomes,
        pageTitle: 'Host Homes List',
        currentPage: 'host-homes'
      });
    })
    .catch(err => console.log(err));
};



exports.postAddHome = (req, res, next) => {
  const { houseName, price, location, rating, photoUrl, description } = req.body;
  const home = new Home({ houseName, price, location, rating, photoUrl, description });
  home.save().then(() => {
    console.log('Home saved successfully');
  });


  res.redirect('/host/host-home-list'
  );

};

exports.postEditHome = (req, res, next) => {
  const { id, houseName, price, location, rating, photoUrl, description } = req.body;
  Home.findById(id).then((home)=>{

    home.houseName=houseName;
    home.price=price;
    home.location=location;
    home.rating=rating;
    home.photoUrl=photoUrl; 
    home.description=description;
    
    home.save().then((result) => {
      console.log('Home updated', result);
    }).catch(err=>{
      console.log("Error while finfing home",err);
    });
    res.redirect('/host/host-home-list' );
  }).catch(err=>{
    console.log("error while finddng  home",err);
  });

};

exports.postDeleteHome = (req, res, next) => {
  const homeId = req.params.homeId;
  console.log('Came to Delete', homeId);
  Home.findByIdAndDelete(homeId).then(() => {

    res.redirect('/host/host-home-list'
    );
  }).catch(error => {
    console.log('Error while deleting', error);
  }
  )
};


