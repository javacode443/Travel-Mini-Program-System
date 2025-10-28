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

    jingdianmingcheng:"",
    jingdiantupian:"",
    menpiaojiage:"",
    shuliang:"",
        jingdianleixingList:"${column.customize}".split(','),
        jingdianleixingIndex:null,
    kaifangshijian:"",
    jingdiandizhi:"",
storeupnum: '0',
    shangjiazhanghao:"",
    shangjiamingcheng:"",
luxiantuijian:"",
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
const jingdianleixingres = await option('jingdianleixing/jingdianleixing')
        jingdianleixingres.data.unshift('请选择景点类型')
this.setData({
        jingdianleixingList: jingdianleixingres.data
})


let  ro=this.data.ro
if(options?.cross){
var obj = wx.getStorageSync('crossObj');
for (var o in obj){
if(o=='jingdianmingcheng'){
this.setData({
  'ruleForm.jingdianmingcheng' : obj[o],
})
ro.jingdianmingcheng = true;
continue;
}
if(o=='jingdiantupian'){
this.setData({
  jingdiantupianPath :baseURL+ obj[o].split(",")[0],
})
ro.jingdiantupian = true;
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
if(o=='jingdianleixing'){
this.setData({
  'ruleForm.jingdianleixing' : obj[o],
})
ro.jingdianleixing = true;
continue;
}
if(o=='kaifangshijian'){
this.setData({
  'ruleForm.kaifangshijian' : obj[o],
})
ro.kaifangshijian = true;
continue;
}
if(o=='luxiantuijian'){
this.setData({
  'ruleForm.luxiantuijian' : obj[o],
})
ro.luxiantuijian = true;
continue;
}
if(o=='jingdianjieshao'){
this.setData({
  'ruleForm.jingdianjieshao' : obj[o],
})
ro.jingdianjieshao = true;
continue;
}
if(o=='jingdiandizhi'){
this.setData({
  'ruleForm.jingdiandizhi' : obj[o],
})
ro.jingdiandizhi = true;
continue;
}
if(o=='storeupnum'){
this.setData({
  'ruleForm.storeupnum' : obj[o],
})
ro.storeupnum = true;
continue;
}
if(o=='clicktime'){
this.setData({
  'ruleForm.clicktime' : obj[o],
})
ro.clicktime = true;
continue;
}
if(o=='clicknum'){
this.setData({
  'ruleForm.clicknum' : obj[o],
})
ro.clicknum = true;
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
        jingdianleixingres.data.map((item, index) => {
        if (item == data.jingdianleixing) {
            this.setData({
                    jingdianleixingIndex: index,
                    jingdianleixing: item
            })
        }else if (this.data.jingdianleixingList.length == 1) {
            this.setData({
                    jingdianleixingIndex: 0,
                    jingdianleixing: v
            })
        }
    })




const url = wx.getStorageSync("baseURL") + "/"
const detailList = data
this.setData({
detailList,
     jingdianmingcheng: data.jingdianmingcheng,
        jingdiantupian:data?.jingdiantupian?.split(',')[0],
        jingdiantupianPath:baseURL+data?.jingdiantupian?.split(',')[0],
     menpiaojiage: data.menpiaojiage,
     shuliang: data.shuliang,
     kaifangshijian: data.kaifangshijian,
     luxiantuijian: data.luxiantuijian,
     jingdianjieshao: data.jingdianjieshao,
     jingdiandizhi: data.jingdiandizhi,
        storeupnum: '0',

        clicktime:utils.getCurrentDate("yMDhms"),
        clicknum: '0',

     shangjiazhanghao: data.shangjiazhanghao,
     shangjiamingcheng: data.shangjiamingcheng,

});
//ss读取
let c = this.data
this.setData({
});

}else {
    this.setData({
    })
}



// ss读取
let sessionReadArr=[]
    let shangjiazhanghao= getApp().globalData.userInfo.shangjiazhanghao
    ro.shangjiazhanghao=true
    this.setData({
            shangjiazhanghao,
    })
    sessionReadArr.push('shangjiazhanghao')
    let shangjiamingcheng= getApp().globalData.userInfo.shangjiamingcheng
    ro.shangjiamingcheng=true
    this.setData({
            shangjiamingcheng,
    })
    sessionReadArr.push('shangjiamingcheng')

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














},





















uploadjingdiantupian() {
wx.chooseImage({
count: 1,
sizeType: ['compressed'],
sourceType: ['album', 'camera'],
success: async (res) => {
    const tempFilePaths = res.tempFilePaths;
    // 本地临时图片的路径
    this.setData({
            jingdiantupianPath: tempFilePaths[0]
    })
    let _this = this;
    // 上传网络图片
    const baseURL = wx.getStorageSync('baseURL')
    wx.uploadFile({
        url: `${baseURL}/file/upload`,
        filePath: res.tempFilePaths[0],
        name: 'file',
        header: {
            'Token': wx.getStorageSync('token')
        },
        success: (uploadFileRes) => {
            let result = JSON.parse(uploadFileRes.data);
            // result.file是上传成功为网络图片的名称
            if (result.code == 0) {
                this.setData({
                        jingdiantupian: 'file/' + result.file
                })
            } else {
                wx.showToast({
                    title: result.msg,
                    icon: 'none',
                    duration: 2000
                });
            }
        }
    })

    this.setData({
        face: tempFilePaths[0]
    });

}
})
},
























async jingdianleixingChange(e) {
    const selectedIndex = e.detail.value;
    let  jingdianleixing=this.data.jingdianleixingList[selectedIndex]
    this.setData({
            jingdianleixingIndex: selectedIndex,
            jingdianleixing
    });},
















luxiantuijianInput(e) {
this.setData({
        luxiantuijian: e.detail.value // 每次输入变化时更新文本框的值
});
},

































onclicktimeTap(){
this.setData({
    showclicktime: true,
})
},
clicktimeTap(e) {
this.setData({
    clicktime: e.detail.data
})

},






























async submit() {
    let that = this
    var query = wx.createSelectorQuery();
    // 在 Page 中的某个方法中调用

    query.select('#luxiantuijian').boundingClientRect();
    query.exec(function (res) {
        //res就是 所有标签为v1的元素的信息 的数组
        that.setData({
        luxiantuijian: res[0].dataset.info
        })
    })











if(this.data.clicktime=="请选择最近点击时间"){
this.setData({
        clicktime:""
})

}




    const baseURL = wx.getStorageSync('baseURL') + "/"
    const regex = new RegExp(baseURL, "g");
const obj={
    jingdianmingcheng: this.data. jingdianmingcheng,
        jingdiantupian:this.data.jingdiantupian?.replace(regex, ""),
    menpiaojiage: this.data. menpiaojiage,
    shuliang: this.data. shuliang,
    jingdianleixing: this.data. jingdianleixing,
    kaifangshijian: this.data. kaifangshijian,
        jingdianjieshao: getApp().globalData.editorContent,
    jingdiandizhi: this.data. jingdiandizhi,
    storeupnum: this.data. storeupnum,
    shangjiazhanghao: this.data. shangjiazhanghao,
    shangjiamingcheng: this.data. shangjiamingcheng,
    luxiantuijian:this.data. luxiantuijian,
}
const detailId= getApp().globalData.detailId
const tableName= `jingdianxinxi`

//跨表计算判断
    var obj2;
    var  ruleForm=obj
    obj2 = ruleForm
    this.data.refid==""? ruleForm['refid']= getApp().globalData.detailId:""
    ruleForm['userid']=getApp().globalData.userInfo.id
    var userInfo=getApp().globalData.userInfo


const sessionReadArr=this.data.sessionReadArr
                            ruleForm['jingdianmingcheng']=this.data.jingdianmingcheng











                            ruleForm['menpiaojiage']=this.data.menpiaojiage











    if(this.data.jingdianleixingList[this.data.jingdianleixingIndex]==undefined ){
        wx.showToast({
            icon: "none",
            title: `景点类型不能为空`,
        })
        return
    }
















   let jingdianjieshao=  getApp().globalData.editorContent
    ruleForm['jingdianjieshao']=getApp().globalData.editorContent
    if(jingdianjieshao==='' ){
        wx.showToast({
            icon: "none",
            title: `景点介绍不能为空`,
        })
        return
    }



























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
            let corssRes = await list(`jingdianxinxi`, params)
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














if (ruleForm.id) {
await update(`jingdianxinxi`, ruleForm)
}
else {
await add(`jingdianxinxi`, ruleForm)
            }
        }


        }
        else {


//跨表计算
if (ruleForm.id) {
await update(`jingdianxinxi`, ruleForm)
}
else {
await add(`jingdianxinxi`, ruleForm)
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