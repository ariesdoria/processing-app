<template>
  <div>
    <base-header type="" class="pb-6 pb-8 pt-5 pt-md-8">
      <div class="row">
        <div class="col-xl-3 col-lg-6 back-button">
          <a href="#/price" title="Price">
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
              <label for="price">Product Location</label>
              <span class="required">*</span>
              <base-input
                  formClasses="input-group-alternative mb-3 location-input"
                  placeholder=""
                  v-model="item_location"
                >
              </base-input>
            </div>
            <div class="form-group mt-8"></div>
            <div class="form-group mt-8"></div>
            <div class="form-group mt-8"></div>
          </form>
        </div>
      </div>
      <!-- End charts-->

      <!--Tables-->
      <div class="row mt-8">
        <div class="col-xl-12 mb-5 mt-8 mb-xl-0 text-center">
          <base-button type="primary next-btn-txt" size="md" class="my-4">SUBMIT</base-button>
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
              <div class="circle complete-fourth">
                <a href="#/item_details" class="span-label">2</a>
              </div>
              <div class="circle complete-fourth">
                <a href="#/price" class="span-label">3</a>
              </div>
              <div class="circle complete-fourth">
                <a href="#/location" class="span-label">4</a>
              </div>
            </div>
            <breadcrumb class="breadcrumb-link-container">
              <breadcrumb-item class="breadcrumb-links breadcrumb-link-post-item-fourth">
                <a href="#/scan_item">Post an Item</a>
              </breadcrumb-item>
              <breadcrumb-item class="breadcrumb-links breadcrumb-link-details-fourth">
                <a href="#/item_details">Details</a>
              </breadcrumb-item>
              <breadcrumb-item class="breadcrumb-links breadcrumb-link-pricing-fourth">
                <a href="#/price">Pricing</a>
              </breadcrumb-item>
              <breadcrumb-item class="breadcrumb-links breadcrumb-link-finish-fourth">
                <a href="#/location">Finish</a>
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
import axios from 'axios';

export default {
  data(){
    return{
      item_location: ''
    }
  },
  mounted(){
    window.scrollTo(0,0)
  },
  created(){
    if(localStorage.getItem('jwt') == null)
    {
      this.$router.push('login')
    }
    //Check if item id is empty, otherwise redirect them back to the scan page
    else if(localStorage.getItem('item_id') == null)
    {
      this.$router.push('scan_item')
    } else {
      const https = require('https');
      const agent = new https.Agent({ rejectUnauthorized: false });

      const requestOptions = {
        headers: {
          'Authorization': "Bearer " + localStorage.getItem('jwt'),
          'httpsAgent': agent
        }
      }

      const api_url = 'https://dev.usellx.com/api/v1/Process';

      //Retrieve Location Details
      axios.get(api_url + "/scan?item=" + localStorage.getItem('item_id'), requestOptions)
        .then((response) => {
          this.item_location = response.data.product.location_id
        }).catch((error) => {
          console.log(error)
        })
    }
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
@media screen and (max-width:1024px) {
  .location-input{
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
    .circle.complete-fourth{
      background-color:#1171ef;
      margin-left: 0px;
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
  .breadcrumb-links{
    flex: 0 1 auto;
  }
  .breadcrumb-link-post-item-fourth{
    left:1%;
    position:relative;
  }
  .breadcrumb-link-details-fourth{
    left: -19px;
    position:relative;
  }
  .breadcrumb-link-pricing-fourth{
    right:26px;
    position:relative;
  }
  .breadcrumb-link-finish-fourth{
    right:26px;
    position:relative;
  }
  /***Breadcrumb Links */
}
@media screen and (max-width:768px) {
  .location-input{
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
