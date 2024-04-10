const LOCALSTORAGE_ID = 'CarOil'

let app = new Vue({
    el: "#app",
    data: {
        oilCost100km: 5.5, // 百公里油耗
        oilPrise: 7.7, // 油价单价
        distance: 230, // 距离
        highroadCost: 0, // 高速过路费

        result: 0,  // 总花费

        resultList: [],

        insets: {
            height: 800,
            width: 1920
        }
    },
    mounted() {
        this.$nextTick(()=>{
            this.insets = {
                height: innerHeight,
                width: innerWidth
            }
        })
        // 载入之前的配置
        this.loadConfig()
        // onresize
        onresize = () => {
            this.insets = {
                height: innerHeight,
                width: innerWidth
            }
        }
    },
    methods: {

        // 使用当前记录的配置
        applyCurrentResultConfig(resultInfo){
            this.oilCost100km = Number(resultInfo.oilCost100km) || 0
            this.oilPrise = Number(resultInfo.oilPrise) || 0
            this.distance = Number(resultInfo.distance) || 0
            this.highroadCost = Number(resultInfo.highroadCost) || 0
            this.result = Number(resultInfo.result) || 0
        },

        // 添加当前记录到结果集
        addResult(){
            this.resultList.unshift({
                oilCost100km: this.oilCost100km,
                oilPrise: this.oilPrise,
                distance: this.distance,
                highroadCost: this.highroadCost,
                result: this.result,
            })
            this.saveConfig()
        },

        // 删除记录
        deleteRecord(recordIndex){
            this.resultList.splice(recordIndex,1)
            this.saveConfig()
        },

        // 计算结果
        compute() {
            this.oilCost100km = this.oilCost100km || 0
            this.oilPrise = this.oilPrise || 0
            this.distance = this.distance || 0
            this.highroadCost = this.highroadCost || 0
            this.result =
                this.distance / 100 * this.oilCost100km * this.oilPrise + this.highroadCost
            this.saveConfig()
        },
        // 保存数据
        saveConfig(){
            localStorage.setItem(LOCALSTORAGE_ID, JSON.stringify(this.$data))
        },
        // 载入数据
        loadConfig(){
            let savedConfigString = localStorage.getItem(LOCALSTORAGE_ID)
            if (savedConfigString){
                let savedConfig = JSON.parse(savedConfigString)
                this.oilCost100km = savedConfig.oilCost100km
                this.oilPrise = savedConfig.oilPrise
                this.distance = savedConfig.distance
                this.highroadCost = savedConfig.highroadCost
                this.result = savedConfig.result

                this.resultList = savedConfig.resultList || []
            }
        }
    },
    computed: {},
    watch: {
        oilCost100km(){
            this.compute()
        },
        oilPrise(){
            this.compute()
        },
        distance(){
            this.compute()
        },
        highroadCost(){
            this.compute()
        },
    }
})

document.addEventListener('touchstart', () => {
}, false)


