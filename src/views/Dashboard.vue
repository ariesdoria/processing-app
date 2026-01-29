<template>
  <div>
    <base-header type="" class="pb-6 pb-8 pt-5 pt-md-8">
      <div class="row">
        <div class="col-xl-3 col-lg-6">
          
        </div>
        <div class="col-xl-3 col-lg-6">
          
        </div>
        <div class="col-xl-3 col-lg-6">
          
        </div>
        <div class="col-xl-3 col-lg-6">
          
        </div>
      </div>
    </base-header>

    <div class="container-fluid mt--7">
      <!--Charts-->
      <div class="row">
        <div class="col-xl-12 mb-5 mb-xl-0">
          <base-input
            formClasses="input-group-alternative mb-3"
            addon-right-icon="fa fa-qrcode"
            placeholder="Scan Item">
          </base-input>
          <br>
          <base-input
            formClasses="input-group-alternative mb-3"
            placeholder="Title">
          </base-input>
        </div>
      </div>
      <!-- End charts-->

      <!--Tables-->
      <div class="row mt-5">
        <div class="col-xl-12 mb-5 mb-xl-0 text-center">
          <breadcrumb>
            <breadcrumb-item>
              <a href="#!">Post an Item - </a>
            </breadcrumb-item>
            <breadcrumb-item>
              <a href="#!" class="inactive-link">Details - </a>
            </breadcrumb-item>
            <breadcrumb-item>
              <a href="#!" class="inactive-link">Pricing - </a>
            </breadcrumb-item>
            <breadcrumb-item>
              <a href="#!" class="inactive-link">Finish</a>
            </breadcrumb-item>
          </breadcrumb>
          <br>
          <base-button type="primary next-btn-txt" size="lg" class="my-4">NEXT</base-button>
        </div>
      </div>
      <!--End tables-->
    </div>
  </div>
</template>

<script>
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
</style>
