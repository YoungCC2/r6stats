const formatTime = date => {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  const hour = date.getHours()
  const minute = date.getMinutes()
  const second = date.getSeconds()

  return [year, month, day].map(formatNumber).join('/') + ' ' + [hour, minute, second].map(formatNumber).join(':')
}

const formatNumber = n => {
  n = n.toString()
  return n[1] ? n : '0' + n
}

const formatSecond = date => {
  var secondTime = parseInt(date);// 秒
  var minuteTime = 0;// 分
  var hourTime = 0;// 小时
  if (secondTime > 60) {//如果秒数大于60，将秒数转换成整数
    //获取分钟，除以60取整数，得到整数分钟
    minuteTime = parseInt(secondTime / 60);
    //获取秒数，秒数取佘，得到整数秒数
    secondTime = parseInt(secondTime % 60);
    //如果分钟大于60，将分钟转换成小时
    if (minuteTime > 60) {
      //获取小时，获取分钟除以60，得到整数小时
      hourTime = parseInt(minuteTime / 60);
      //获取小时后取佘的分，获取分钟除以60取佘的分
      minuteTime = parseInt(minuteTime % 60);
    }
  }
  // var result = "" + parseInt(secondTime) + "秒";
  var result = "";

  if (minuteTime >= 0) {
    result = "" + parseInt(minuteTime) + "m" + result;
  }
  if (hourTime >= 0) {
    result = "" + parseInt(hourTime) + "H" + result;
  }

  return result;
}

let  fail = 0,success = 0;
const imgSrcs = [];
const failSrc = [];
const uploadImgs = (data, resolve) => {
  if (data.length == 0) {
    resolve({
      fail: failSrc,
      success: imgSrcs
    });
  } else {
    wx.uploadFile({
      url: 'https://www.yhugo.cn/yh/qiniu/statUpload', //仅为示例，非真实的接口地址
      filePath: data[0],
      name: 'inputFile',
      formData: {
        
      },
      success: function (res) {
        console.log(res, typeof res);
        success++;
        data.shift();
        imgSrcs.push(JSON.parse(res.data).path);
      },
      fail:function(err){
        console.log(err);
        fail++; 
        failSrc.push(data[0]);
        data.shift(data[0]);
      },
      complete: function (res){
        console.log(res)
        uploadImgs(data, resolve);
      }
    })
  }
}

/**
 * 
 * @param {*} str
 * 提取所有文本，展示答案简略形式 
 */
const removeHTMLTag = (str) => {
  str = str.replace(/<\/?[^>]*>/g, ''); //去除HTML tag
  str = str.replace(/[ | ]*\n/g, '\n'); //去除行尾空白
  str = str.replace(/\n[\s| | ]*\r/g, '\n'); //去除多余空行
  str = str.replace(/ /ig, '');//去掉 
  str = str.slice(0, 65);
  str = str + "...";
  return str;
}
module.exports = {
  formatTime: formatTime,
  formatSecond: formatSecond,
  uploadImgs: uploadImgs,
  removeHTMLTag: removeHTMLTag
}
