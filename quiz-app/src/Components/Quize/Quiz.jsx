import React,{useRef, useState} from 'react';
import './Quiz.css';
import { data } from '../../assets/data';

const Quiz=()=>{
    let [index,setIndex] = useState(0);
    let [question,setQuestion] = useState(data[index]);
    let [lock,setLock] = useState(false);
    let [score,setScore] = useState(0);
    let [result,setResult] = useState(false);

    let Option1 = useRef(null);
    let Option2 = useRef(null);
    let Option3 = useRef(null);
    let Option4 = useRef(null);

    let Option_Array = [Option1,Option2,Option3,Option4];


    const checkAns=(e,ans)=>{    //e is element
        if(lock===false){
            if(question.ans === ans){
                e.target.classList.add('correct');
                setLock(true);
                setScore(prev=>prev + 1);
            }
            else{
                e.target.classList.add('wrong');
                setLock(true);
                Option_Array[question.ans-1].current.classList.add('correct');
            }
        }
    }

    const next=()=>{
        if(lock===true){
            if(index === data.length-1){
                setResult(true);
                return 0;            
            }
            setIndex(++index);
            setQuestion(data[index]);
            setLock(false);
            Option_Array.map((option)=>{
                option.current.classList.remove('wrong');
                option.current.classList.remove('correct');
                return null;
            })
        }
    }
    const reset=()=>{
        setIndex(0);
        setQuestion(data[0]);
        setScore(0);
        setLock(false);
        setResult(false);
    }

    return(
        <div className='container'>
            <h1>Quize App</h1>
            <hr/>
            {result?<><h2>You Have Scored {score} out of {data.length}</h2>
            {score>=3?<h2>Congrat's you have <spam className='pass'>Passed.</spam><i class="fa-solid fa-face-smile"></i></h2>:
            <h2><spam className='fail'>Failed,</spam><i class="fa-regular fa-face-frown-open"></i>Try again</h2>}
                <button onClick={reset}>Reset</button></>:<>
                <h2>{index + 1}.{question.question}</h2>
                <ul>
                    <li ref={Option1} onClick={(e)=>{checkAns(e,1)}}>{question.option1}</li>
                    <li ref={Option2} onClick={(e)=>{checkAns(e,2)}}>{question.option2}</li>
                    <li ref={Option3} onClick={(e)=>{checkAns(e,3)}}>{question.option3}</li>
                    <li ref={Option4} onClick={(e)=>{checkAns(e,4)}}>{question.option4}</li>
                </ul>
                <button onClick={next}>Next</button>
                <div className='index'>{index+1} of { data.length } Questions</div>
                </>}
        </div>
    )
}
export default Quiz