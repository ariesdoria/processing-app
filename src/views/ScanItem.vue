<template>
  <modal v-model:show="scan_modal" modal-classes="modal-danger" modal-content-classes="bg-gradient-danger">
    <template v-slot:header>
      <h5 class="modal-title" id="exampleModalLabel">Enter Item ID</h5>
    </template>
    <p class="text-center">Please enter the item ID in order to scan item!</p>
    <template v-slot:footer>
    </template>
  </modal>

  <div>
    <base-header type="" class="pb-6 pb-8 pt-5 pt-md-8">
      <div class="row">
        <div class="col-xl-3 col-lg-6 back-button">
        </div>
      </div>
    </base-header>

    <div class="container-fluid mt--8">
      <!--Charts-->
      <div class="row">
        <div class="col-xl-12 mb-5 mb-xl-0 processing-container">
          <form role="form">
            <div class="col-md-10 mb-5 mb-xl-0 scan-title-container">
              <div class="form-group">
                <label for="scan item">Scan Item</label>
                <span class="required">*</span>
                <base-input
                  formClasses="input-group-alternative mb-3 scan-title-input"
                  placeholder=""
                  addon-left-icon="fas fa-qrcode"
                  v-model="scanned_item_id"
                >
                </base-input>
              </div>
              <div class="scan-btn-container">
                <button class="btn btn-primary btn-md" type="button" @click="scanItem">Scan Item</button>
              </div>
            </div>
            <hr />
            <scan-item-loader v-show="scan_loader"></scan-item-loader>
            <div v-show="scan_details" class="scan-detail-container">
              <div class="form-group">
                <label for="title">Title</label>
                <span class="required">*</span>
                <base-input
                  formClasses="input-group-alternative mb-3 scan-title-input"
                  placeholder=""
                  v-model="item_title"
                >
                </base-input>
              </div>
              <div class="form-group">
                <carousel :settings="settings" :breakpoints="breakpoints" v-model="item_image">
                  <slide v-for="slide in 10" :key="slide">
                    <div class="carousel__item">
                      <img :src="item_image" />
                    </div>
                  </slide>

                  <template #addons>
                    <navigation />
                  </template>
                </carousel>
              </div>
              <div class="form-group">
                <!-- Item Images -->
                <div
                  class="image-container"
                  @dragover.prevent="dragOver"
                  @dragleave.prevent="dragLeave"
                  @drop.prevent="drop($event)"
                >
                  <div class="drop" v-show="dropped == 2"></div>
                  <!-- Error Message -->
                  <div v-show="error" class="error">
                    {{ error }}
                  </div>

                  <!-- To inform user how to upload image -->
                  <div v-show="Imgs.length == 0" class="beforeUpload">
                    <input
                      type="file"
                      style="z-index: 1"
                      accept="image/*"
                      ref="uploadInput"
                      @change="previewImgs"
                      multiple
                    />
                    <svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                      <title>Upload Image</title>
                      <g id="Upload_Image" data-name="Upload Image">
                        <g id="_Group_" data-name="&lt;Group&gt;">
                          <g id="_Group_2" data-name="&lt;Group&gt;">
                            <g id="_Group_3" data-name="&lt;Group&gt;">
                              <circle
                                id="_Path_"
                                data-name="&lt;Path&gt;"
                                cx="18.5"
                                cy="16.5"
                                r="5"
                                style="
                                  fill: none;
                                  stroke: #303c42;
                                  stroke-linecap: round;
                                  stroke-linejoin: round;
                                "
                              />
                            </g>
                            <polyline
                              id="_Path_2"
                              data-name="&lt;Path&gt;"
                              points="16.5 15.5 18.5 13.5 20.5 15.5"
                              style="
                                fill: none;
                                stroke: #303c42;
                                stroke-linecap: round;
                                stroke-linejoin: round;
                              "
                            />
                            <line
                              id="_Path_3"
                              data-name="&lt;Path&gt;"
                              x1="18.5"
                              y1="13.5"
                              x2="18.5"
                              y2="19.5"
                              style="
                                fill: none;
                                stroke: #303c42;
                                stroke-linecap: round;
                                stroke-linejoin: round;
                              "
                            />
                          </g>
                          <g id="_Group_4" data-name="&lt;Group&gt;">
                            <polyline
                              id="_Path_4"
                              data-name="&lt;Path&gt;"
                              points="0.6 15.42 6 10.02 8.98 13"
                              style="
                                fill: none;
                                stroke: #303c42;
                                stroke-linecap: round;
                                stroke-linejoin: round;
                              "
                            />
                            <polyline
                              id="_Path_5"
                              data-name="&lt;Path&gt;"
                              points="17.16 11.68 12.5 7.02 7.77 11.79"
                              style="
                                fill: none;
                                stroke: #303c42;
                                stroke-linecap: round;
                                stroke-linejoin: round;
                              "
                            />
                            <circle
                              id="_Path_6"
                              data-name="&lt;Path&gt;"
                              cx="8"
                              cy="6.02"
                              r="1.5"
                              style="
                                fill: none;
                                stroke: #303c42;
                                stroke-linecap: round;
                                stroke-linejoin: round;
                              "
                            />
                            <path
                              id="_Path_7"
                              data-name="&lt;Path&gt;"
                              d="M19.5,11.6V4A1.5,1.5,0,0,0,18,2.5H2A1.5,1.5,0,0,0,.5,4V15A1.5,1.5,0,0,0,2,16.5H13.5"
                              style="
                                fill: none;
                                stroke: #303c42;
                                stroke-linecap: round;
                                stroke-linejoin: round;
                              "
                            />
                          </g>
                        </g>
                      </g>
                    </svg>

                    <p class="mainMessage">
                      {{ uploadMsg ? uploadMsg : "Click to upload or drop your images here" }}
                    </p>
                  </div>
                  <div class="imgsPreview" v-show="Imgs.length > 0">
                    <button type="button" class="clearButton" @click="reset">
                      {{ clearAll ? clearAll : "clear All" }}
                    </button>
                    <div class="imageHolder" v-for="(img, i) in Imgs" :key="i">
                      <img :src="img" />
                      <span class="delete" style="color: white" @click="deleteImg(--i)">
                        <svg
                          class="icon"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </span>
                      <div class="plus" @click="append" v-if="++i == Imgs.length">+</div>
                    </div>
                  </div>
                </div>
                <!-- End Item Images -->
              </div>
            </div>
          </form>
        </div>
      </div>
      <!-- End charts-->

      <!--Tables-->
      <div class="row mt-5">
        <div class="col-xl-12 mb-5 mb-xl-0 text-center">
          <base-button type="button" size="md" class="btn btn-primary next-btn-txt my-4" @click="nextBtnPage">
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
              <div class="circle">
                <span class="span-label">2</span>
              </div>
              <div class="circle">
                <span class="span-label">3</span>
              </div>
              <div class="circle">
                <span class="span-label">4</span>
              </div>
            </div>
            <breadcrumb class="breadcrumb-link-container">
              <breadcrumb-item class="breadcrumb-links breadcrumb-link-post-item">
                <a href="#!">Post an Item</a>
              </breadcrumb-item>
              <breadcrumb-item class="breadcrumb-links breadcrumb-link-details">
                <span class="inactive-link">Details</span>
              </breadcrumb-item>
              <breadcrumb-item class="breadcrumb-links breadcrumb-link-pricing">
                <span class="inactive-link">Pricing</span>
              </breadcrumb-item>
              <breadcrumb-item class="breadcrumb-links breadcrumb-link-finish">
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
import 'vue3-carousel/dist/carousel.css';
import { Carousel, Slide, Navigation } from 'vue3-carousel';
import ScanItemLoader from "../components/ScanItemLoader.vue";
import axios from "axios";

export default {
  components: {
    Carousel,
    Slide,
    Navigation,
    ScanItemLoader,
  },
  data(){
    return {
      scan_loader: false,
      scan_details: false,
      scanned_item_id: '',
      scan_modal: false,

      //Scanned_items
      item_title: '',
      item_image: '',
      item_categories:[],
      item_conditions:[],
      item_condition_notes: '',
      item_brand: '',
      item_product_id_type: [],
      item_product_id: '',
      item_mpn: '',
      item_asin: '',
      //Price
      item_amazon_price: '',
      item_msrp_price: '',
      item_base_price: '',
      //Location
      item_location: '',

      //Item Images
      error: "",
      files: [],
      dropped: 0,
      Imgs: [],
    }
  },
  //Images
  props: {
    max: Number,
    uploadMsg: String,
    maxError: String,
    fileError: String,
    clearAll: String,
  },
  setup(){
    return {
			// carousel settings
			settings: {
				itemsToShow: 1,
				snapAlign: "center"
			},
			// breakpoints are mobile first
			// any settings not specified will fallback to the carousel settings
			breakpoints: {
				// 700px and up
				768: {
					itemsToShow: 1,
					snapAlign: "center"
				},
				// 1024 and up
				1024: {
					itemsToShow: 1,
					snapAlign: "start"
				}
			}
		}
  },
  methods:{
    //Item Images
    dragOver() {
      this.dropped = 2;
    },
    dragLeave() {},
    drop(e) {
      let status = true;
      let files = Array.from(e.dataTransfer.files)
      if (e && files) {
        files.forEach((file) => {
          if (file.type.startsWith("image") === false) status = false;
        });
        if (status == true) {
          if (
            this.$props.max &&
            files.length + this.files.length > this.$props.max
          ) {
            this.error = this.$props.maxError
              ? this.$props.maxError
              : `Maximum files is` + this.$props.max;
          } else {
            this.files.push(...files);
            this.previewImgs();
          }
        } else {
          this.error = this.$props.fileError
            ? this.$props.fileError
            : `Unsupported file type`;
        }
      }
      this.dropped = 0;
    },
    append() {
      this.$refs.uploadInput.click();
    },
    readAsDataURL(file) {
      return new Promise(function (resolve, reject) {
        let fr = new FileReader();
        fr.onload = function () {
          resolve(fr.result);
        };
        fr.onerror = function () {
          reject(fr);
        };
        fr.readAsDataURL(file);
      });
    },
    deleteImg(index) {
      this.Imgs.splice(index, 1);
      this.files.splice(index, 1);
      this.$emit("changed", this.files);
      this.$refs.uploadInput.value = null;
    },
    previewImgs(event) {
      if (
        this.$props.max &&
        event &&
        event.currentTarget.files.length + this.files.length > this.$props.max
      ) {
        this.error = this.$props.maxError
          ? this.$props.maxError
          : `Maximum files is` + this.$props.max;
        return;
      }
      if (this.dropped == 0) this.files.push(...event.currentTarget.files);
      this.error = "";
      this.$emit("changed", this.files);
      let readers = [];
      if (!this.files.length) return;
      for (let i = 0; i < this.files.length; i++) {
        readers.push(this.readAsDataURL(this.files[i]));
      }
      Promise.all(readers).then((values) => {
        this.Imgs = values;
      });
    },
    reset() {
      this.$refs.uploadInput.value = null;
      this.Imgs = [];
      this.files = [];
      this.$emit("changed", this.files);
    },
    //End Item Images
    scanItem(){
      if(this.scanned_item_id == '')
      {
        this.scan_modal = true
      } else {
        const https = require('https');
        const agent = new https.Agent({ rejectUnauthorized: false });

        const requestOptions = {
          headers: {
            'Authorization': "Bearer " + localStorage.getItem('jwt'),
            'httpsAgent': agent
          }
        }

        const api_url = "https://dev.usellx.com/api/v1/Process";

        this.scan_loader = true,
        setTimeout(() => {
          this.scan_details = true
      }, 1000);
        setTimeout(() => {
          this.scan_loader = false
        }, 1000);
        //Retrieve Scan Item
        axios.get(api_url + "/scan?item=" + this.scanned_item_id, requestOptions)
          .then((response) => {
            this.item_title = response.data.product.title;
            this.item_image = response.data.product.main_image;
            this.Imgs = response.data.product.other_images;
            this.item_categories = response.data.categories;
            this.item_conditions = response.data.conditions;
            this.item_brand = response.data.product.brand;
            this.item_product_id_type = response.data.product.product_id_type;
            this.item_product_id = response.data.product.product_id;
            this.item_mpn = response.data.product.mpn;
            this.item_asin = response.data.product.asin;
            //Prices
            this.item_amazon_price = response.data.product.amazon_price;
            this.item_msrp_price = response.data.product.msrp;
            this.item_base_price = response.data.product.base_price;
            //End Price
            this.item_location = response.data.product.location_id; 
          }).catch((error) => {
            console.log(error);
          })
        }
    },
    nextBtnPage()
    {
      if(this.scanned_item_id == '')
      {
        alert('You must scan an item in order to proceed to the next page!')
      } else {
        //Store the scanned item details into localStorage
        localStorage.setItem('item_id', this.scanned_item_id);
        localStorage.setItem('item_title', this.item_title);
        localStorage.setItem('item_image', this.item_image);
        localStorage.setItem('item_images', JSON.stringify(this.Imgs));
        //Check if there is data existing on localStorage. If it is, redirect to the next page otherwise, set the data
        if(localStorage.getItem('item_categories') != null || localStorage.getItem('item_conditions') != null || localStorage.getItem('item_condition_notes') != null || localStorage.getItem('item_brand') != null || localStorage.getItem('item_product_id_type') != null || localStorage.getItem('item_product_id') != null || localStorage.getItem('item_mpn') != null || localStorage.getItem('item_asin') != null || localStorage.getItem('item_amazon_price') != null || localStorage.getItem('item_msrp_price') != null || localStorage.getItem('item_base_price') != null || localStorage.getItem('item_location') != null) 
        {
          this.$router.push('item_details')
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
        }
        this.$router.push('item_details');
      }
    }
  },
  created(){
    if(localStorage.getItem('jwt') == null)
    {
      this.$router.push('login')
    }
    //Get the scanned item details into localStorage
    if(localStorage.getItem('item_id') != null)
    {
      this.scanned_item_id = localStorage.getItem('item_id')
      this.scan_details = true;
    }
    if(localStorage.getItem('item_title') != null)
    {
      this.item_title = localStorage.getItem('item_title');
    }
    if(localStorage.getItem('item_image') != null)
    {
      this.item_image = localStorage.getItem('item_image');
    }
    if(localStorage.getItem('item_images') != null)
    {
      this.Imgs = JSON.parse(localStorage.getItem('item_images'));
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
.button-links{
  color: #ffff !important;
}
/**Image Carousel**/
.carousel__item {
	min-height: 200px;
	width: 100%;
	background-color: #f3f3f3;
	color: white;
	font-size: 20px;
	border-radius: 8px;
	display: flex;
	justify-content: center;
	align-items: center;
}

.carousel__slide {
	padding: 10px;
}

.carousel__prev,
.carousel__next {
	box-sizing: content-box;
	border: 5px solid white;
  background-color: #1171ef !important;
}
/**End Image Carousel**/
/**Image Container**/
.image-container {
  width: 100%;
  height: 100%;
  background: #f7fafc;
  border: 0.5px solid #a3a8b1;
  border-radius: 10px;
  padding: 30px;
  position: relative;
}
.drop {
  width: 100%;
  height: 100%;
  top: 0;
  border-radius: 10px;
  position: absolute;
  background-color: #f4f6ff;
  left: 0;
  border: 3px dashed #a3a8b1;
}
.error {
  text-align: center;
  color: red;
  font-size: 15px;
}
.beforeUpload {
  position: relative;
  text-align: center;
}
.beforeUpload input {
  width: 100%;
  margin: auto;
  height: 100%;
  opacity: 0;
  position: absolute;
  background: red;
  display: block;
}
.beforeUpload input:hover {
  cursor: pointer;
}
.beforeUpload .icon {
  width: 150px;
  margin: auto;
  display: block;
}
.imgsPreview .imageHolder {
  width: 150px;
  height: 150px;
  background: #fff;
  position: relative;
  border-radius: 10px;
  margin: 5px 5px;
  display: inline-block;
}
.imgsPreview .imageHolder img {
  object-fit: cover;
  width: 100%;
  height: 100%;
}
.imgsPreview .imageHolder .delete {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 29px;
  height: 29px;
  color: #fff;
  background: red;
  border-radius: 50%;
}
.imgsPreview .imageHolder .delete:hover {
  cursor: pointer;
}
.imgsPreview .imageHolder .delete .icon {
  width: 66%;
  height: 66%;
  display: block;
  margin: 4px auto;
}
.imgsPreview .imageHolder .plus {
  color: #2d3748;
  background: #f7fafc;
  border-radius: 50%;
  font-size: 21pt;
  height: 30px;
  width: 30px;
  text-align: center;
  border: 1px dashed;
  line-height: 23px;
  position: absolute;
  right: -42px;
  bottom: 43%;
}
.plus:hover {
  cursor: pointer;
}
.clearButton {
  color: #2d3748;
  position: absolute;
  top: 7px;
  right: 7px;
  background: none;
  border: none;
  cursor: pointer;
}
/**End Image Container**/
@media screen and (max-width:1024px) {
  .scan-btn-container{
    margin-top: -8.3%;
    left:100%;
    position: relative;
    margin-left: 10px;
    width:120px !important;
  }
  .scan-title-input{
    border-radius: 0.3rem !important;
    border: 1px solid #d3d3d3 !important;
  }
  .scan-title-container{
    padding-right:0px !important;
    padding-left:0px !important;
    max-width:87% !important;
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
  .breadcrumb-link-post-item{
    left:1%;
    position:relative;
  }
  .breadcrumb-link-details{
    left:-20px;
    position:relative;
  }
  .breadcrumb-link-pricing{
    right:24px;
    position:relative;
  }
  .breadcrumb-link-finish{
    right:27px;
    position:relative;
  }
  /***Breadcrumb Links */
  .breadcrumb-line-container{
    padding-right:200px !important;
    padding-left:200px !important;
  }
  }
@media screen and (max-width:812px)
{
  .breadcrumb-line-container{
    padding-right:180px !important;
    padding-left:180px !important;
  }
  .scan-btn-container{
    margin-top: -10.8%;
    left: 100%;
    position: relative;
    margin-left: 5px;
  }
  .scan-title-container{
    padding-right:0px !important;
    padding-left:0px !important;
    max-width:84% !important;
  }
}
@media screen and (max-width:768px)
{
  .scan-btn-container{
    margin-top: -11.8%;
    left: 100%;
    position: relative;
    margin-left: 5px;
  }
  .scan-title-input{
    border-radius: 0.3rem !important;
    border: 1px solid #d3d3d3 !important;
  }
  .scan-title-container{
    padding-right:0px !important;
    padding-left:0px !important;
    max-width: 84% !important;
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
  .scan-btn-container{
    margin-top: -36% !important;
    left: 100% !important;
    position: relative;
    margin-left: 3px !important;
    width:113px !important;
  }
  .scan-title-container{
    padding-right:15px !important;
    padding-left:15px !important;
    max-width:65% !important;
  }
  .breadcrumb-line-container{
    display: none;
  }
  .chain{
    display:none !important;
  }
  .breadcrumb-link-container{
    display:none !important;
  }
  .scan-detail-container{
    padding-right:15px;
    padding-left:15px;
  }
  .processing-container{
    padding-right:25px !important;
    padding-left:25px !important;
  }
}
</style>
