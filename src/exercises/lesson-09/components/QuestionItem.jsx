import { useContext, useState } from 'react';
import { SurveyContext } from '../SurveyContext';
import { QUESTION_TYPES } from '../surveyReducer';
import styles from '../StudentWork.module.css';

// Question Item Component - Students will add Edit/Delete functionality here
export function QuestionItem({ question }) {
  //HINT: use these with controlled form
  const [workingText, setWorkingText] = useState(question.question);

  const { state, dispatch } = useContext(SurveyContext);

  const isEditing = state.ui.editingQuestionId === question.id;

  const [editingOptionIndex, setEditingOptionIndex] = useState(null);
  const [workingOptionText, setWorkingOptionText] = useState('');

  const handleEditOption = (index, option) => {
    setEditingOptionIndex(index);
    setWorkingOptionText(option);
  };

  const handleSaveOption = (index) => {
    dispatch({
      type: 'UPDATE_OPTION_TEXT',
      payload: {
        questionId: question.id,
        optionIndex: index,
        newText: workingOptionText,
      },
    });

    setEditingOptionIndex(null);
    setWorkingOptionText('');
  };

  const handleDeleteOption = (index) => {
    dispatch({
      type: 'DELETE_OPTION_FROM_QUESTION',
      payload: {
        questionId: question.id,
        optionIndex: index,
      },
    });
  };

  const handleAddOption = () => {
    const newOption = prompt('Enter new option:');

    if (!newOption) return;

    dispatch({
      type: 'ADD_OPTION_TO_QUESTION',
      payload: {
        questionId: question.id,
        optionText: newOption,
      },
    });
  };

  // Helper function to convert type to title case
  const formatQuestionType = (type) => {
    return type
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join('-');
  };

  // TODO: Students will add edit functionality here
  const handleEdit = () => {
    dispatch({
      type: 'SET_EDITING_QUESTION',
      payload: {
        questionId: isEditing ? null : question.id,
      },
    });
  };

  // TODO: Students will add save functionality here
  const handleSave = () => {
    console.log('TODO: Implement save functionality');
    // Hint: Use UPDATE_QUESTION_TEXT action with workingText
  };

  // TODO: Students will add delete functionality here
  const handleDelete = () => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this question?'
    );

    if (!confirmed) return;

    dispatch({
      type: 'DELETE_QUESTION',
      payload: {
        id: question.id,
      },
    });
  };

  return (
    <div className={styles['question-item']}>
      <div className={styles['question-header']}>
        <span className={styles['question-type']}>
          Question Type: {formatQuestionType(question.type)}
        </span>
        <div className={styles['question-actions']}>
          {/* TODO: Students add Edit and Delete buttons here */}
          <button className={styles['edit-btn']} onClick={handleEdit}>
            {isEditing ? 'Cancel' : 'Edit'}
          </button>
          <button className={styles['delete-btn']} onClick={handleDelete}>
            Delete (TODO)
          </button>
        </div>
      </div>

      {/* TODO: Students will add conditional controlled form to edit question here */}
      <div className={styles['question-content']}>
        {isEditing ? (
          <>
            <input
              value={workingText}
              onChange={(e) => setWorkingText(e.target.value)}
            />

            <div>
              <button
                onClick={() =>
                  dispatch({
                    type: 'UPDATE_QUESTION_TEXT',
                    payload: {
                      id: question.id,
                      newText: workingText,
                    },
                  })
                }
              >
                Save
              </button>

              <button
                onClick={() =>
                  dispatch({
                    type: 'SET_EDITING_QUESTION',
                    payload: {
                      questionId: null,
                    },
                  })
                }
              >
                Cancel
              </button>
            </div>
          </>
        ) : (
          <h3>{question.question}</h3>
        )}
      </div>

      {question.type === QUESTION_TYPES.MULTIPLE_CHOICE && (
        <div className={styles['options-section']}>
          <h4>Answer Options:</h4>
          <ul>
            {question.options.map((option, index) => (
              <li key={index} className={styles['option-item']}>
                {editingOptionIndex === index ? (
                  <>
                    <input
                      value={workingOptionText}
                      onChange={(e) => setWorkingOptionText(e.target.value)}
                    />

                    <button onClick={() => handleSaveOption(index)}>
                      Save
                    </button>

                    <button onClick={() => setEditingOptionIndex(null)}>
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <span className={styles['option-text']}>{option}</span>

                    <button onClick={() => handleEditOption(index, option)}>
                      Edit
                    </button>

                    <button
                      onClick={() => handleDeleteOption(index)}
                      disabled={question.options.length <= 2}
                    >
                      Delete
                    </button>
                  </>
                )}
              </li>
            ))}

            <button onClick={handleAddOption}>+ Add Option</button>
          </ul>
        </div>
      )}
    </div>
  );
}
