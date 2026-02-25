import { useState } from 'react'
import { useCalendar, useVisits, useFamilyMembers, useAuth, usePhotoUpload, useChannels, useCategories } from '../hooks'
import { CalendarGrid } from '../components/calendar'
import { VisitListPanel, VisitForm } from '../components/visit'
import { Modal, FAB, Button } from '../components/common'
import './CalendarPage.css'

export function CalendarPage({ onOpenSettings }) {
  const { familyMember, signOut } = useAuth()
  const { members } = useFamilyMembers()
  const { channels } = useChannels()
  const { categories } = useCategories()
  const {
    calendarDays,
    selectedDate,
    startDate,
    endDate,
    weeksBack,
    loadMorePast,
    loadMoreFuture,
    goToToday,
    selectDate,
  } = useCalendar()

  // useVisits is still needed for create/update/delete operations
  // and for the side panel. Calendar grid lazy loads its own data per week.
  const { createVisit, updateVisit, deleteVisit, getVisitsForDate } =
    useVisits(startDate, endDate)

  const { uploadMultiple, uploading, uploadProgress, resetProgress } = usePhotoUpload()

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingVisit, setEditingVisit] = useState(null)
  const [isSaving, setIsSaving] = useState(false)

  const selectedVisits = selectedDate ? getVisitsForDate(selectedDate) : []

  const handleAddVisit = () => {
    setEditingVisit(null)
    setIsModalOpen(true)
  }

  const handleEditVisit = (visit) => {
    setEditingVisit(visit)
    setIsModalOpen(true)
  }

  const handleDeleteVisit = async (id) => {
    if (window.confirm('Are you sure you want to delete this idea?')) {
      await deleteVisit(id)
    }
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingVisit(null)
    resetProgress()
  }

  const handleSubmitVisit = async (formData, pendingPhotos) => {
    if (!familyMember) {
      alert('Unable to save: User profile not loaded. Please refresh the page.')
      return
    }

    setIsSaving(true)

    try {
      if (editingVisit) {
        await updateVisit(editingVisit.id, formData)
        if (pendingPhotos.length > 0) {
          await uploadMultiple(pendingPhotos, editingVisit.id)
        }
      } else {
        const visit = await createVisit({
          ...formData,
          familyMemberId: familyMember.id,
          familyMemberName: familyMember.name,
        })
        if (pendingPhotos.length > 0) {
          await uploadMultiple(pendingPhotos, visit.id)
        }
      }
      handleCloseModal()
    } catch (error) {
      console.error('Error saving visit:', error)
      alert('Failed to save visit. Please try again.')
    } finally {
      setIsSaving(false)
    }
  }

  const handleClosePanel = () => {
    selectDate(null)
  }

  return (
    <div className="calendar-page">
      <div className="calendar-page__topbar">
        <div className="calendar-page__topbar-left">
          <h1 className="calendar-page__app-title">Content Planner</h1>
          <span className="calendar-page__user">
            <span
              className="calendar-page__user-dot"
              style={{ backgroundColor: familyMember?.color }}
            />
            {familyMember?.name}
          </span>
        </div>
        <div className="calendar-page__topbar-right">
          <Button variant="secondary" size="small" onClick={goToToday}>
            Today
          </Button>
          <button type="button" className="calendar-page__settings" onClick={onOpenSettings} aria-label="Settings">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z" />
            </svg>
          </button>
          <button className="calendar-page__signout" onClick={signOut}>
            Sign Out
          </button>
        </div>
      </div>

      <div className="calendar-page__main">
        <div className={`calendar-page__calendar ${selectedDate ? 'calendar-page__calendar--with-panel' : ''}`}>
          <CalendarGrid
            calendarDays={calendarDays}
            selectedDate={selectedDate}
            members={members}
            channels={channels}
            categories={categories}
            onDateSelect={selectDate}
            onLoadMorePast={loadMorePast}
            onLoadMoreFuture={loadMoreFuture}
            weeksBack={weeksBack}
          />
        </div>

        {!selectedDate && (
          <div className="calendar-page__peek" aria-hidden="true" />
        )}

        {selectedDate && (
          <VisitListPanel
            date={selectedDate}
            visits={selectedVisits}
            members={members}
            channels={channels}
            categories={categories}
            onAddVisit={handleAddVisit}
            onEditVisit={handleEditVisit}
            onDeleteVisit={handleDeleteVisit}
            onClose={handleClosePanel}
          />
        )}
      </div>

      <FAB onClick={handleAddVisit} label="Add idea" />

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingVisit ? 'Edit Idea' : 'Add Idea'}
        size="medium"
      >
        <VisitForm
          initialData={
            editingVisit || {
              date: selectedDate || new Date().toISOString().split('T')[0],
            }
          }
          channels={channels}
          categories={categories}
          currentMember={familyMember}
          onSubmit={handleSubmitVisit}
          onCancel={handleCloseModal}
          isLoading={isSaving || uploading}
          uploadProgress={uploadProgress}
        />
      </Modal>
    </div>
  )
}
