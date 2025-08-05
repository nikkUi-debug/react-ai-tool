import Answer from "./Answers";

const QuestionAnswer=({item, index})=>{
    return (
        <>
         <div
                    key={index + Math.random()}
                    className={item.type === "q" ? "flex justify-end" : ""}
                  >
                    {item.type === "q" ? (
                      <li
                        key={index + Math.random()}
                        className="text-right p-3 border-8 bg-zinc-700 rounded-tl-3xl rounded-br-3xl rounded-bl-3xl border-zinc-500 border-none w-fit text-white"
                      >
                        <Answer
                          ans={item.text}
                          index={index}
                          totalResult={1}
                          type={item.type}
                        />
                      </li>
                    ) : (
                      item.text.map((ansItem, ansIndex) => (
                        <li
                          key={ansIndex + Math.random()}
                          className="text-left p-1 "
                        >
                          <Answer
                            ans={ansItem}
                            index={ansIndex}
                            totalResult={item.text.length}
                            type={item.type}
                          />
                        </li>
                      ))
                    )}
                  </div>
        </>
    )
}

export default QuestionAnswer;