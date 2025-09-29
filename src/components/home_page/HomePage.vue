<template>
  <div id="BodyCon">
    <div class="box" style="margin-top: 35px;">
      <div>
        <p style="padding-bottom: 10px">数据提交 &ensp;&ensp; {{this.keyInfo}}</p>
        <hr>
        <div id="envSelect">
          <div style="width: 100%">
            <div style="margin-top: 8px">
              数据名：
              <a-select :style="{width:'320px'}" placeholder="Please select ..."
                        :loading="selectLoading" @change="changeSelect">
                <a-option v-for="(item, index) in initialData" :key="item.name" :value="index">
                  {{ item.remarks ? item.remarks : item.name }}
                </a-option>
              </a-select>
            </div><br>
            <div style="margin-top: 8px; font-size: 16px">
              剩余位置：<span id="num">{{ this.remainder }}</span>
            </div>
          </div>
        </div>
        <div id="tips" v-show="tips.is_show">
          <a-alert :type="tips.show_level" closable>
            <template #title>
              {{tips.show_title}}
            </template>
            <div class="notice" id="notice"></div>
          </a-alert>
        </div>
        <div class="envInput">
        <a-form :model="addData">
          <div>
            <a-textarea type="text" placeholder="数据值" :disabled="nextDisabled"
              v-model="addData.value" auto-size allow-clear/>
            </div>
            <span v-show="isKey">
              <br>
              <a-input type="text" placeholder="卡密" :disabled="nextDisabled"
                v-model="addData.key" />
            </span>
            <div>
              <br>
              <a-input type="text" placeholder="备注（可空）" :disabled="nextDisabled"
                v-model="addData.remark" />
            </div>
            <div style="text-align: center; padding-top: 20px;">
              <a-button type="primary" style="width: 200px;" :disabled="nextDisabled" @click="handleSubmit">提&ensp;&ensp;交</a-button>
            </div>
        </a-form>
      </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";
export default {
  name: "HomePage",
  data() {
    return {
      selectLoading: true,
      nextDisabled: true,
      initialData: [],
      remainder: 0,
      isKey: false,
      keyInfo: "",
      tips: {
        is_show: false,
        level: "info",
        show_level: "success",
        show_title: "Tips",
        content: ""
      },
      addData: {
        name: 0,
        value: "",
        remark: "",
        key: ""
      }
    }
  },
  methods: {
    // 获取信息
    getInitialData() {
      axios.get("/api/online/service").then((res) => {
        this.initialData = res.data
      })
      // 缓存中获取 KEY
      this.addData.key = localStorage.getItem('cd-key');

      this.selectLoading = false
      this.nextDisabled = false
    },
    // 选项变更
    changeSelect(sn) {
      this.addData.name = this.initialData[sn]["name"]
      this.remainder = this.initialData[sn]["remainder"]
      this.tips.is_show = this.initialData[sn]["is_prompt"]
      this.tips.level = this.initialData[sn]["prompt_level"]
      this.tips.content = this.initialData[sn]["prompt_content"]
      this.isKey = this.initialData[sn]["enable_key"]

      // 设置展示 Tips Level
      if (this.tips.level === "info") {
        this.tips.show_level = "success"
        this.tips.show_title = "Tips"
      } else if (this.tips.level === "warn") {
        this.tips.show_level = "warning"
        this.tips.show_title = "Waring"
      } else {
        this.tips.show_level = "error"
        this.tips.show_title = "Error"
      }

      document.getElementById("notice").innerHTML = this.tips.content
    },
    // 提交数据
    handleSubmit() {
      this.nextDisabled = true
      axios.post("/api/submit/service", this.addData).then((res) => {
        // 请求成功
        if (res["code"] === 2000) {
          this.$message.success(res.data.msg)
          // 设置卡密
          localStorage.setItem('cd-key', this.addData.key)
          setTimeout(() => {
            location.reload()
          }, 1500)
        } else {
          this.$message.warning(res.data.msg)
        }
      })
      this.nextDisabled = false
    },
    // 获取卡密信息
    getKeyInfo() {
      let key = localStorage.getItem('cd-key');
      if (!(key === null || key === "")) {
        // KEY存在，获取KEY信息
        axios.post("/api/key_check", {"key": key}).then((res) => {
          if (res["code"] === 2000) {
            this.keyInfo = "卡密剩余次数:" + res.data["count"]
          } else {
            this.$message.warning(res.data.msg)
          }
        })
      }
    }
  },
  mounted() {
    this.getInitialData()
    this.getKeyInfo()
  }
}
</script>

<style scoped>
	.box {
		margin: 0 auto;
		width: 61.8%;
		padding: 30px;
		background: rgba(250, 249, 249, .8);
		box-sizing: border-box;
		box-shadow: 0 15px 25px rgb(60 64 67 / 25%);
		border-radius: 15px;
	}

	@media screen and (max-width:912px) {
		.box {
			width: 80%;
		}
	}

	@media screen and (max-width:540px) {
		.box {
			width: 500px;
		}
	}

	@media screen and (max-width:420px) {
		.box {
			width: 360px;
		}
	}

	@media screen and (max-width:375px) {
		.box {
			width: 330px;
		}
	}

	@media screen and (max-width:280px) {
		.box {
			width: 255px;
		}
	}

	.envInput {
		width: 70%;
		text-align: center;
		margin: 20px auto 0;
	}

  #tips {
    width: 90%;
    text-align: center;
    margin: 20px auto 0;
  }

	#envSelect {
		text-align: center;
		margin: 20px auto 0;
	}
</style>
