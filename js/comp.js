// @ts-ignore
const { createApp , ref , Ref } = Vue  ;

const app = createApp({
  setup(){
    const num = ref(0);
    const inputValue = ref(0);
    const history = ref([]);
    const totalStep = ref(0);
    const hideIntro = ref(false);
    function step(){
      history.value.push(num.value)
      if(num.value%2==0)num.value=num.value/2;
      else num.value=num.value*3+1;
      console.log()
      if(!(new Set([1, 2, 4]).has(num.value)))totalStep.value++;
    }
    function handelChangeNum(){
      num.value=inputValue.value||0;
      totalStep.value=0;
      history.value=[];
    }
    /**
     * @param {number} refnum
     * @returns {string}
     */
    function oddOrEven(refnum){
      if(refnum%2==0)return "Even";
      return "Odd";
    }
    return{
      inputValue,
      num,
      history,
      totalStep,
      hideIntro,
      step,
      handelChangeNum,
      oddOrEven
    }
  }
});

app.mount('#app');