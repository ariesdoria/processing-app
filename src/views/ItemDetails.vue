<template>
  <div>
    <base-header type="" class="pb-6 pb-8 pt-5 pt-md-8">
      <div class="row">
        <div class="col-xl-3 col-lg-6 back-button">
          <a title="Scan Item" @click="previousBtnPage()">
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
              <label for="category">
                Category
                <span class="required">*</span>
              </label>
              <select class="form-control" id="item_category">
                <option v-for="(itm_category, i) in item_categories" :key="i" :value="itm_category">
                  {{ itm_category }}
                </option>
              </select>
            </div>
            <div class="form-group">
              <label for="condition">
                Condition
                <span class="required">*</span>
              </label>
              <select class="form-control" id="item_condition">
                <option v-for="(itm_condition, i) in item_conditions" :key="i" :value="itm_condition">
                  {{ itm_condition }}
                </option>
              </select>
            </div>
            <div class="form-group">
              <label for="condition notes">
                Condition Notes
              </label>
              <textarea class="form-control" rows="3" v-model="item_condition_notes">
              </textarea>
            </div>
          </form>
          <div class="form-group">
           <vue-collapsible-panel-group>
              <vue-collapsible-panel :expanded="false">
                  <template #title>
                      Other Item Details
                  </template>
                  <template #content>
                      <div class="form-group">
                        <label for="brand">
                          Brand
                        </label>
                        <span class="required">*</span>
                        <base-input
                          formClasses="input-group-alternative mb-3 mpn-brand-asin-input"
                          placeholder=""
                          v-model="item_brand"
                        >
                        </base-input>
                      </div>
                      <div class="form-group">
                        <label for="product id">
                          Product ID
                        </label>
                        <span class="required">*</span>
                        <select class="form-control product-id-select" aria-label="Default select example">
                          <option>
                            {{ item_product_id_type.toUpperCase() }}
                          </option>
                        </select>
                        <base-input
                          formClasses="input-group-alternative mb-3 product-id-input"
                          placeholder=""
                          :disabled="disabled"
                          v-model="item_product_id"
                        >
                        </base-input>
                      </div>
                      <div class="form-group">
                        <label for="mpn">
                          MPN
                        </label>
                        <span class="required">*</span>
                        <base-input
                          formClasses="input-group-alternative mb-3 mpn-brand-asin-input"
                          placeholder=""
                          v-model="item_mpn"
                        >
                        </base-input>
                      </div>
                      <div class="form-group">
                        <label for="asin">
                          ASIN
                        </label>
                        <span class="required">*</span>
                        <base-input
                          formClasses="input-group-alternative mb-3 mpn-brand-asin-input"
                          placeholder=""
                          v-model="item_asin"
                        >
                        </base-input>
                      </div>
                  </template>
              </vue-collapsible-panel>
          </vue-collapsible-panel-group>
          </div>
        </div>
      </div>
      <!-- End charts-->

      <!--Tables-->
      <div class="row mt-5">
        <div class="col-xl-12 mb-5 mb-xl-0 text-center">
          <base-button type="button" size="md" class="btn btn-primary next-btn-txt my-4" @click="nextBtnPage()">
            <a class="button-links">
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
              <div class="circle complete-second">
                <a href="#/item_details" class="span-label">2</a>
              </div>
              <div class="circle">
                <span class="span-label">3</span>
              </div>
              <div class="circle">
                <span class="span-label">4</span>
              </div>
            </div>
            <breadcrumb class="breadcrumb-link-container">
              <breadcrumb-item class="breadcrumb-links breadcrumb-link-post-item-second">
                <a href="#/scan_item">Post an Item</a>
              </breadcrumb-item>
              <breadcrumb-item class="breadcrumb-links breadcrumb-link-details-second">
                <a href="#/item_details">Details</a>
              </breadcrumb-item>
              <breadcrumb-item class="breadcrumb-links breadcrumb-link-pricing-second">
                <span class="inactive-link">Pricing</span>
              </breadcrumb-item>
              <breadcrumb-item class="breadcrumb-links breadcrumb-link-finish-second">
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
import {
  VueCollapsiblePanelGroup,
  VueCollapsiblePanel,
} from '@swoga/vue-collapsible-panel'

import '@swoga/vue-collapsible-panel/dist/vue-collapsible-panel.css'
//import axios from 'axios'

export default {
  components: {
    VueCollapsiblePanelGroup,
    VueCollapsiblePanel
  },
  data(){
    return{
      //Product ID textbox
      disabled: false,
      //Scanned Options
      item_categories: [],
      item_conditions: [],
      item_condition_notes: '',
      item_brand: '',
      item_product_id_type: [],
      item_product_id: '',
      item_mpn: '',
      item_asin: '',
      //item_price: '',
      item_amazon_price:'',
      item_msrp_price:'',
      item_base_price:'',
      item_location: ''
    }
  },
  mounted(){
    window.scrollTo(0,0)
  },
  methods:{
    nextBtnPage()
    {
      //If prices are 0, redirect to price page
      if(localStorage.getItem('item_amazon_price') == '0.00' && localStorage.getItem('item_msrp_price') == '0.00' && localStorage.getItem('item_base_price') == '0.00')
      {
        localStorage.setItem('item_categories', JSON.stringify(this.item_categories));
        localStorage.setItem('item_conditions', JSON.stringify(this.item_conditions));
        localStorage.setItem('item_condition_notes', this.item_condition_notes);
        localStorage.setItem('item_brand', this.item_brand);
        localStorage.setItem('item_product_id_type', this.item_product_id_type);
        localStorage.setItem('item_product_id', this.item_product_id);
        localStorage.setItem('item_mpn', this.item_mpn);
        localStorage.setItem('item_asin', this.item_asin);
        localStorage.setItem('item_location', this.item_location);

        this.$router.push('price');
      }
      else {
        localStorage.setItem('item_categories', JSON.stringify(this.item_categories));
        localStorage.setItem('item_conditions', JSON.stringify(this.item_conditions));
        localStorage.setItem('item_condition_notes', this.item_condition_notes);
        localStorage.setItem('item_brand', this.item_brand);
        localStorage.setItem('item_product_id_type', this.item_product_id_type);
        localStorage.setItem('item_product_id', this.item_product_id);
        localStorage.setItem('item_mpn', this.item_mpn);
        localStorage.setItem('item_asin', this.item_asin);
        localStorage.setItem('item_amazon_price', this.item_amazon_price);
        localStorage.setItem('item_msrp_price', this.item_msrp_price);
        localStorage.setItem('item_base_price', this.item_base_price);
        localStorage.setItem('item_location', this.item_location);

        this.$router.push('location');
      }
      
    },
    previousBtnPage()
    {
      localStorage.setItem('item_condition_notes', this.item_condition_notes);
      localStorage.setItem('item_categories', JSON.stringify(this.item_categories));
      localStorage.setItem('item_conditions', JSON.stringify(this.item_conditions));
      localStorage.setItem('item_brand', this.item_brand);
      localStorage.setItem('item_product_id_type', this.item_product_id_type);
      localStorage.setItem('item_product_id', this.item_product_id);
      localStorage.setItem('item_mpn', this.item_mpn);
      localStorage.setItem('item_asin', this.item_asin);
      localStorage.setItem('item_location', this.item_location);

      this.$router.push('scan_item');
    }
  },
  created(){
    //Check if token is empty and redirect them back to the login screen
    if(localStorage.getItem('jwt') == null)
    {
      this.$router.push('login');
    }
    //If item ID is empty redirect them back to the scan item screen 
    else if(localStorage.getItem('item_id') == null) 
    {
      this.$router.push('scan_item')
    }
    //Get the data from localStorage and set it on each item detail element
    if(localStorage.getItem('item_categories') != null)
    {
      this.item_categories = JSON.parse(localStorage.getItem('item_categories'));
    }
    if(localStorage.getItem('item_conditions') != null)
    {
      this.item_conditions = JSON.parse(localStorage.getItem('item_conditions'));
    }
    if(localStorage.getItem('item_condition_notes') != null)
    {
      this.item_condition_notes = localStorage.getItem('item_condition_notes');
    }
    else if(localStorage.getItem('item_condition_notes') == null)
    {
      this.item_condition_notes = localStorage.getItem('item_condition_notes');
    }
    if(localStorage.getItem('item_brand') != null)
    {
      this.item_brand = localStorage.getItem('item_brand');
    }
    if(localStorage.getItem('item_product_id_type') != null)
    {
      this.item_product_id_type = localStorage.getItem('item_product_id_type');
    }
    //Check if product id type is empty or 'Does not apply' and set to empty. Otherwise retrieve the product ID
    if(localStorage.getItem('item_product_id_type') == '')
    {
      this.disabled = true;
    } else {
      if(localStorage.getItem('item_product_id') != null)
      {
        this.item_product_id = localStorage.getItem('item_product_id');
      }
    }
    if(localStorage.getItem('item_mpn') != null)
    {
      this.item_mpn = localStorage.getItem('item_mpn');
    }
    if(localStorage.getItem('item_asin') != null)
    {
      this.item_asin = localStorage.getItem('item_asin'); 
    }
  }
}
</script>

<style>
.button-links{
  color: #ffff !important;
}
@media screen and (max-width:1024px) {
  .product-id-input{
    width: 79% !important;
    left: 21% !important;
    position: relative !important;
    margin-top: -4.6% !important;
    border-radius: 0.3rem !important;
    border: 1px solid #d3d3d3 !important;
  }
  .product-id-select{
    width: 20% !important;
  }
  .mpn-brand-asin-input{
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
    .circle.complete-second{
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
  .breadcrumb-link-post-item-second{
    left:1%;
    position:relative;
  }
  .breadcrumb-link-details-second{
    left: -19px;
    position:relative;
  }
  .breadcrumb-link-pricing-second{
    right:26px;
    position:relative;
  }
  .breadcrumb-link-finish-second{
    right:26px;
    position:relative;
  }
  /***Breadcrumb Links */
}
@media screen and (max-width:812px) {
  .product-id-input{
    width:79% !important;
    left: 21% !important;
    position: relative !important;
    margin-top: -6.1% !important;
    border-radius: 0.3rem !important;
    border: 1px solid #d3d3d3 !important;
  }
}
@media screen and (max-width:768px) {
  .product-id-input{
    margin-top: -6.5% !important;
    border-radius: 0.3rem !important;
    border: 1px solid #d3d3d3 !important;
  }
  .mpn-brand-asin-input{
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
  .product-id-input{
    margin-top: 2.5% !important;
    border-radius: 0.3rem !important;
    border: 1px solid #d3d3d3 !important;
    width:100% !important;
    left:0% !important;
  }
  .processing-container{
    padding-right:25px !important;
    padding-left:25px !important;
  }
  .product-id-select{
    width:100% !important;
  }
}
</style>
