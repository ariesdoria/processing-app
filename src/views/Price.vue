<template>
  <div>
    <base-header type="" class="pb-6 pb-8 pt-5 pt-md-8">
      <div class="row">
        <div class="col-xl-3 col-lg-6 back-button">
          <a href="#/item_details" title="Item Details">
            <i class="fas fa-chevron-left text-info fa-2x"></i>
          </a>
        </div>
      </div>
    </base-header>

    <div class="container-fluid mt--8">
      <!--Charts-->
      <div class="row">
        <div class="col-xl-12 mb-5 mb-xl-0 processing-container">
          <form>
             <div class="form-group">
                <label for="price">Price</label>
                <base-input
                  formClasses="input-group-alternative mb-3 price-input"
                  placeholder=""
                  addon-left-icon="fas fa-dollar-sign"
                  v-model="item_price"
                >
                </base-input>
                <p class="my-3">Need to search for item prices? <a href="https://www.google.com" target="_blank">Click here...</a></p>
              </div>
              <div class="form-group mt-8">

              </div>
              <div class="form-group mt-8">

              </div>
              <div class="form-group mt-8">

              </div>
          </form>
        </div>
      </div>
      <!-- End charts-->

      <!--Tables-->
      <div class="row mt-8">
        <div class="col-xl-12 mb-5 mt-8 mb-xl-0 text-center">
          <base-button type="primary next-btn-txt" size="md" class="my-4">
            <a href="#/location" class="button-links">
              NEXT
            </a>
          </base-button>
          <br>
          <div class="col-xl-12 mb-xl-0 text-center breadcrumb-line-container">
            <div class="line">
            </div>
          </div>
          <div class="col-xl-12 mb-5 mb-xl-0 text-center">
            <div class="chain">
              <div class="circle complete">
                <a href="#/scan_item" class="span-label">1</a>
              </div>
              <div class="circle complete-third">
                <a href="#/item_details" class="span-label">2</a>
              </div>
              <div class="circle complete-third">
                <a href="#/price" class="span-label">3</a>
              </div>
              <div class="circle">
                <span class="span-label">4</span>
              </div>
            </div>
            <breadcrumb class="breadcrumb-link-container">
              <breadcrumb-item class="breadcrumb-links breadcrumb-link-post-item-third">
                <a href="#/scan_item">Post an Item</a>
              </breadcrumb-item>
              <breadcrumb-item class="breadcrumb-links breadcrumb-link-details-third">
                <a href="#/item_details">Details</a>
              </breadcrumb-item>
              <breadcrumb-item class="breadcrumb-links breadcrumb-link-pricing-third">
                <a href="#/pricing">Pricing</a>
              </breadcrumb-item>
              <breadcrumb-item class="breadcrumb-links breadcrumb-link-finish-third">
                <span class="inactive-link">Finish</span>
              </breadcrumb-item>
            </breadcrumb>
          </div>
        </div>
      </div>
      <!--End tables-->
    </div>
  </div>
</template>

<script>
//import axios from 'axios';

export default {
  data(){
    return{
      //Item Price
      item_price: ''
    }
  },
  mounted(){
    window.scrollTo(0,0)
  },
  created(){
    //Check if token is empty, otherwise redirect them back to login screen
    if(localStorage.getItem('jwt') == null)
    {
      this.$router.push('login')
    }
    //Check if item id is empty, otherwise redirect them back to the scan item page
    // else if(localStorage.getItem('item_id') == null)
    // {
    //   this.$router.push('scan_item')
    // } else {
    //   const https = require('https');
    //   const agent = new https.Agent({ rejectUnauthorized: false });

    //   const requestOptions = {
    //     headers: {
    //       'Authorization': "Bearer " + localStorage.getItem('jwt'),
    //       'httpsAgent': agent
    //     }
    //   }

    //   const api_url = 'https://dev.usellx.com/api/v1/Process';

    //   //Retrieve Price Details
    //   axios.get(api_url + "/scan?item=" + localStorage.getItem('item_id'), requestOptions)
    //     .then((response) => {
    //       if(response.data.product.msrp != '0.00' && response.data.product.base_price != '0.00')
    //       {
    //         this.$router.push('location')
    //       }

    //       }).catch((error) => {
    //         console.log(error)
    //       })
    // }
  }
}
</script>

<style>
.inactive-link {
  color: #d3d3d3
}
.next-btn-txt{
  font-size:25px !important;
}
.btn-primary{
  background-color: #1171ef !important;
  border-color: #1171ef !important;
}
.required{
  color: #d9534f;
}
.button-links{
  color: #ffff !important;
}
@media screen and (max-width:1024px) {
  .price-input{
    border-radius: 0.3rem !important;
    border: 1px solid #d3d3d3 !important;
  }
   /***Breadcrumbs***/
  .chain{
    margin-top: 40px;
    justify-content:space-evenly;
    display: flex;
    align-items:stretch;
    width:100%;
    padding-left: 30px;
    padding-right: 30px;
  }   
    .circle{
      width: 50px;
      height: 50px;
      background: #ddd;
      border: 2px solid #eee;
      border-radius: 25px;
      display: inline-block;
      margin-top: -35px;
      margin-right: 30px;
    }
    .circle.complete{
      background-color:#1171ef;
      margin-left:35px;
    }
    .circle.complete-third{
      background-color:#1171ef;
      margin-left:0px;
    }
    .label
    {
      width:50px;
      text-align:center;  
    }
    .span-label{
      font-weight: bold;
      color: #fff;
      position: relative;
      top: 10px;
    }
  /***Breadcrumbs */
  /***Breadcrumb Links */
  .breadcrumb-link-container{
    justify-content: space-evenly;
    display: flex;
    align-items: stretch;
    width: 100%;
    padding-right: 0px;
    padding-left: 0px;
  }
  .line{
      height: 0px;
      border-top: 2px solid #eee;
      border-bottom: 2px solid #eee;
      width: 100%;
      margin-left: 5px;
      display: flex;
      align-items: stretch;
      justify-content: space-evenly;
      top: 34px;
      position: relative;
    }
  .breadcrumb-links{
    flex: 0 1 auto;
  }
  .breadcrumb-link-post-item-third{
    left:1%;
    position:relative;
  }
  .breadcrumb-link-details-third{
    left: -19px;
    position:relative;
  }
  .breadcrumb-link-pricing-third{
    right:26px;
    position:relative;
  }
  .breadcrumb-link-finish-third{
    right:26px;
    position: relative;
  }
  /***Breadcrumb Links */
}
@media screen and (max-width:768px) {
  .price-input{
    border-radius: 0.3rem !important;
    border: 1px solid #d3d3d3 !important;
  }
  .breadcrumb-line-container{
      padding-right:129px !important;
      padding-left:129px !important;
    }
}
@media screen and (max-width:375px)
{
  .back-button{
    padding-top:15%;
  }
  .processing-container{
    padding-right:25px !important;
    padding-left:25px !important;
  }
}
</style>
