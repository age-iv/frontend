var basic = $('#main-cropper').croppie({
  viewport: {width: 260, height: 260, type: 'circle'},
  boundary: {height: 280},
  // showZoomer: false
});

$(".upload-button,.st-cropper-select-btn").on('click', function (event) {
  $("#select").click();
});

function readFile(input) {
  if (input.files && input.files[0]) {
    var reader = new FileReader();
    
    reader.onload = function (e) {
      $('#main-cropper').croppie('bind', {
        url: e.target.result
      });
    }
    
    reader.readAsDataURL(input.files[0]);
  }
}

$('.actionSelect input').on('change', function () {
  $('.cropper-wrap').addClass('active-image')
  readFile(this);
  
});
$('.actionUpload').on('click', function (e) {
  let button = $(e.target),
    message = button.parents("form").children('.info-warning');
  
  basic.croppie('result', 'blob').then(function (blob) {
    let formData = new FormData();
    formData.append('file', blob, 'newAvatar.png');
    formData.append('SITE_ID', 's1');
    formData.append('sessid', BX.message('bitrix_sessid'));
    const queryPhoto = {
      c: 'merlion.intranet:profile',
      action: 'editPhoto',
      mode: 'class'
    };
    
    let request = new XMLHttpRequest();
    request.open('POST', '/bitrix/services/main/ajax.php?' + $.param(queryPhoto, true));
    request.send(formData);
    
    request.onload = function () {
      if (request.status !== 200) { // анализируем HTTP-статус ответа, если статус не 200, то произошла ошибка
        message.addClass('info-error_save').find('.info-warning__text').text('Ошибка. Попробуйте позже');
      } else { // если всё прошло гладко, выводим результат
        let response = JSON.parse(request.response);
        if (response.status === 'error') {
          message.addClass('info-error_save').find('.info-warning__text').text('Ошибка. Попробуйте позже');
          button.attr('disabled', true);
          for (const k in response.errors) {
            console.log(response.errors[k].message);
          }
        }
        if (response.status === 'success') {
          const data = response.data;
          switch (data.status) {
            case 'ok':
              message.addClass('info-warning_save');
              let userPhoto = $('#userPhoto');
              userPhoto.attr('style', 'background-image:url("' + data.value + '");');
              userPhoto.parents('.upload-block').addClass('moderation');
              button.attr('disabled', true);
              break;
            case 'error':
              message.addClass('info-error_save').find('.info-warning__text').text(data.message);
              button.attr('disabled', true);
              break;
          }
        }
      }
    };
    
    request.onerror = function () {
      message.addClass('info-error_save').find('.info-warning__text').text('Ошибка. Попробуйте позже');
    };
  });
});
