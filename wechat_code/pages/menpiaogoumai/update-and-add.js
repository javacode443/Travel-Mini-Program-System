// pages/edit/edit.js
const {
detail,
option,
update,
add,
list,
    follow,
    faceMatch,
    session,
    rubbish,
    baiduIdentify
} = require("../../api/index.js")

const des = require('../../utils/des.js')
const utils = require("../../utils/index.js")

Page({

/**
* 页面的初始数据
*/
data: {
    baseURL:'',
    sessionReadArr:[],

detailList: null,
id: "",
cross:"",
ruleForm:{},
userid:getApp().globalData.userInfo.id,
userInfo:getApp().globalData.userInfo,
ro:{
},

    dingdanbianhao:"",
    jingdianmingcheng:"",
    menpiaojiage:"",
    shuliang:"",
    goumaishijian:"请选择时间",
showgoumaishijian:false,
    yonghuzhanghao:"",
    yonghuxingming:"",
    shoujihaoma:"",
    shangjiazhanghao:"",
    shangjiamingcheng:"",
},

    // 监听 yiwanjiage 字段的变化
    watch: {

    },
/**
* 生命周期函数--监听页面加载
*/
async onLoad(options) {
    if(!this.data.userid){
        let nowTable = wx.getStorageSync("nowTable");
        const res = await session(nowTable)
        getApp().globalData.userInfo=res.data
    }
    let baseURL =wx.getStorageSync('baseURL') + '/'
const id = getApp().globalData.detailId
    this.setData({
        refid:id,
        baseURL
    })
//人脸识别


let  ro=this.data.ro
if(options?.cross){
var obj = wx.getStorageSync('crossObj');
for (var o in obj){
if(o=='dingdanbianhao'){
this.setData({
  'ruleForm.dingdanbianhao' : obj[o],
})
ro.dingdanbianhao = true;
continue;
}
if(o=='jingdianmingcheng'){
this.setData({
  'ruleForm.jingdianmingcheng' : obj[o],
})
ro.jingdianmingcheng = true;
continue;
}
if(o=='menpiaojiage'){
this.setData({
  'ruleForm.menpiaojiage' : obj[o],
})
ro.menpiaojiage = true;
continue;
}
if(o=='shuliang'){
this.setData({
  'ruleForm.shuliang' : obj[o],
})
ro.shuliang = true;
continue;
}
if(o=='dingdanjine'){
this.setData({
  'ruleForm.dingdanjine' : obj[o],
})
ro.dingdanjine = true;
continue;
}
if(o=='goumaishijian'){
this.setData({
  'ruleForm.goumaishijian' : obj[o],
})
ro.goumaishijian = true;
continue;
}
if(o=='yonghuzhanghao'){
this.setData({
  'ruleForm.yonghuzhanghao' : obj[o],
})
ro.yonghuzhanghao = true;
continue;
}
if(o=='yonghuxingming'){
this.setData({
  'ruleForm.yonghuxingming' : obj[o],
})
ro.yonghuxingming = true;
continue;
}
if(o=='shoujihaoma'){
this.setData({
  'ruleForm.shoujihaoma' : obj[o],
})
ro.shoujihaoma = true;
continue;
}
if(o=='shangjiazhanghao'){
this.setData({
  'ruleForm.shangjiazhanghao' : obj[o],
})
ro.shangjiazhanghao = true;
continue;
}
if(o=='shangjiamingcheng'){
this.setData({
  'ruleForm.shangjiamingcheng' : obj[o],
})
ro.shangjiamingcheng = true;
continue;
}
}
  let  statusColumnName=wx.getStorageSync('statusColumnName');
    statusColumnName=statusColumnName.replace('[',"").replace(']',"");
    this.setData({
        ro,
        cross:options?.cross,
        statusColumnName
    })
}

if(id){
// 如果上一级页面传递了id，获取改id数据信息
const   data=getApp().globalData.detailList


const url = wx.getStorageSync("baseURL") + "/"
const detailList = data
this.setData({
detailList,
       'ro.dingdanbianhao':true,
        dingdanbianhao: data.dingdanbianhao ? data.dingdanbianhao  : this.getUUID(),
     jingdianmingcheng: data.jingdianmingcheng,
     menpiaojiage: data.menpiaojiage,
     shuliang: data.shuliang,
     dingdanjine: data.dingdanjine,
        goumaishijian:utils.getCurrentDate("yMDhms"),
     yonghuzhanghao: data.yonghuzhanghao,
     yonghuxingming: data.yonghuxingming,
     shoujihaoma: data.shoujihaoma,
        ispay: '未支付',

     shangjiazhanghao: data.shangjiazhanghao,
     shangjiamingcheng: data.shangjiamingcheng,

});
//ss读取
let c = this.data
this.setData({
dingdanjine: c.menpiaojiage*c.shuliang?.toFixed(2),
});
this.dingdanjine()

}else {
    this.setData({
dingdanbianhao: this.getUUID(),
    })
}



// ss读取
let sessionReadArr=[]
    let yonghuzhanghao= getApp().globalData.userInfo.yonghuzhanghao
    ro.yonghuzhanghao=true
    this.setData({
            yonghuzhanghao,
    })
    sessionReadArr.push('yonghuzhanghao')
    let yonghuxingming= getApp().globalData.userInfo.yonghuxingming
    ro.yonghuxingming=true
    this.setData({
            yonghuxingming,
    })
    sessionReadArr.push('yonghuxingming')
    let shoujihaoma= getApp().globalData.userInfo.shoujihaoma
    ro.shoujihaoma=true
    this.setData({
            shoujihaoma,
    })
    sessionReadArr.push('shoujihaoma')

this.setData({
cross:options?.cross,
ro,
id,
 sessionReadArr

})




},

getUUID () {
return new Date().getTime();
},
onUnload: function () {
console.log('页面被卸载，执行销毁操作');
},
onShow() {






this.setData({
        goumaishijian:utils.getCurrentDate("yMDhms")
})







this.dingdanjine()
},



dingdanjine() {
        //`c.menpiaojiage*c.shuliang`.split('c.')
let c = this.data
let a = c.menpiaojiage*c.shuliang
this.setData({
        dingdanjine : a.toFixed(2)
})
},



















































ongoumaishijianTap(){
this.setData({
    showgoumaishijian: true,
})
},
goumaishijianTap(e) {
this.setData({
    goumaishijian: e.detail.data
})

},






















































async submit() {
    let that = this
    var query = wx.createSelectorQuery();






if(this.data.goumaishijian=="请选择购买时间"){
this.setData({
        goumaishijian:""
})

}







    const baseURL = wx.getStorageSync('baseURL') + "/"
    const regex = new RegExp(baseURL, "g");
const obj={
    dingdanbianhao: this.data. dingdanbianhao,
    jingdianmingcheng: this.data. jingdianmingcheng,
    menpiaojiage: this.data. menpiaojiage,
    shuliang: this.data. shuliang,
    dingdanjine: this.data. dingdanjine,
    goumaishijian: this.data. goumaishijian,
    yonghuzhanghao: this.data. yonghuzhanghao,
    yonghuxingming: this.data. yonghuxingming,
    shoujihaoma: this.data. shoujihaoma,
    ispay: this.data. ispay,
    shangjiazhanghao: this.data. shangjiazhanghao,
    shangjiamingcheng: this.data. shangjiamingcheng,
}
const detailId= getApp().globalData.detailId
const tableName= `menpiaogoumai`

//跨表计算判断
    var obj2;
    var  ruleForm=obj
    obj2 = ruleForm
    this.data.refid==""? ruleForm['refid']= getApp().globalData.detailId:""
    ruleForm['userid']=getApp().globalData.userInfo.id
    var userInfo=getApp().globalData.userInfo
obj2 = wx.getStorageSync('crossObj');
var table = wx.getStorageSync('crossTable');
const targetshuliang_4 = ruleForm.shuliang ? ruleForm.shuliang : this.data.shuliang;
if((parseFloat(obj2[targetshuliang_4]) - parseFloat(ruleForm[targetshuliang_4])) < 0){
wx.showToast({
    icon: "none",
    title: '数量不足',
});
return;
}


const sessionReadArr=this.data.sessionReadArr



















































    //更新跨表属性
    var crossuserid;
    var crossrefid;
    var crossoptnum;

    if(this.data.cross) {
        wx.setStorageSync('crossCleanType', true);
        var statusColumnName = wx.getStorageSync('statusColumnName');
        if (statusColumnName != '') {
                obj2 = wx.getStorageSync('crossObj');
            if (!statusColumnName.startsWith("[")) {
                for (var o in obj2) {
                    if (o == statusColumnName) {
                        obj2[o] = statusColumnValue;
                    }

                }
                var table = wx.getStorageSync('crossTable');
obj2.shuliang
obj2.shuliang - this.data.shuliang
                 await update(table, obj2)
            } else {

                crossuserid =getApp().globalData.userInfo.id
                crossrefid =  this.data.id
                crossoptnum = wx.getStorageSync('statusColumnName');
                crossoptnum = crossoptnum.replace(/\[/, "").replace(/\]/, "");
                            }
        }
    }
    this.data.cross ? (crossrefid = this.data.id, crossuserid = getApp().globalData.userInfo.id) : ""

        if(crossrefid && crossuserid) {
            ruleForm['crossuserid'] = getApp().globalData.userInfo.id
            ruleForm['crossrefid'] =this.data.id

            this.setData({
                ruleForm
            })
            let params = {
                page: 1,
                limit: 10,
                crossuserid: crossuserid,
                crossrefid: crossrefid,
            }
                        const tips = wx.getStorageSync('tips')
            let corssRes = await list(`menpiaogoumai`, params)
            crossoptnum = wx.getStorageSync('statusColumnName');
            crossoptnum = crossoptnum.match(/\d+/g);
            if (corssRes.data.total >= parseInt(crossoptnum)) {
                wx.showToast({
                    icon: "none",
                    title: tips,
                })
                                wx.removeStorageSync('crossCleanType');
                return ;
            }
            else {


//跨表计算












obj2 = wx.getStorageSync('crossObj');
var table = wx.getStorageSync('crossTable');
    obj2.shuliang
    obj2.shuliang - this.data.shuliang
await update(table, obj2)
if (ruleForm.id) {
await update(`menpiaogoumai`, ruleForm)
}
else {
await add(`menpiaogoumai`, ruleForm)
            }
        }


        }
        else {


//跨表计算
obj2 = wx.getStorageSync('crossObj');
var table = wx.getStorageSync('crossTable');
obj2.shuliang
obj2.shuliang - this.data.shuliang
await update(table, obj2)
if (ruleForm.id) {
await update(`menpiaogoumai`, ruleForm)
}
else {
await add(`menpiaogoumai`, ruleForm)
            }
        }
getApp().globalData.editorContent=''
wx.showToast({
title: '提交成功',
icon: "none"
})

            const preId = getApp().globalData.detailId
            let res = await detail(table, preId)
            getApp().globalData.detailList = res.data
            wx.navigateBack({
                delta: 1,
                complete: () => {
                    // 触发事件通知，传递需要更新的数据
                    const pages = getCurrentPages();
                    if (pages.length >= 1) {
                        const prePage = pages[pages.length - 1];
                        prePage.onLoad(); //
                    }
                }
            })













 },

onHide() {

},

/**
* 生命周期函数--监听页面卸载
*/
onUnload() {

},


/**
* 页面相关事件处理函数--监听用户下拉动作
*/
onPullDownRefresh() {

},

/**
* 页面上拉触底事件的处理函数
*/
onReachBottom() {

},

/**
* 用户点击右上角分享
*/
onShareAppMessage() {

}
})