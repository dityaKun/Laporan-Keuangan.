"use client"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Check, ChevronsUpDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface IkiAutocompleteProps {
  value: string
  onValueChange: (value: string) => void
  placeholder?: string
}

interface IkiSuggestion {
  kode_iki: string
  id_project: string
  tahun: number
}

export function IkiAutocomplete({ value, onValueChange, placeholder = "Pilih nomor IKI..." }: IkiAutocompleteProps) {
  const [open, setOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [suggestions, setSuggestions] = useState<IkiSuggestion[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (searchTerm.length > 0) {
        setLoading(true)
        try {
          const response = await fetch(`/api/iki/search?q=${encodeURIComponent(searchTerm)}`)
          if (response.ok) {
            const data = await response.json()
            setSuggestions(data)
          }
        } catch (error) {
          console.error('Error fetching IKI suggestions:', error)
        } finally {
          setLoading(false)
        }
      } else {
        setSuggestions([])
      }
    }

    const timeoutId = setTimeout(fetchSuggestions, 300)
    return () => clearTimeout(timeoutId)
  }, [searchTerm])

  const handleSelect = (selectedValue: string) => {
    onValueChange(selectedValue)
    setOpen(false)
    setSearchTerm("")
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <div className="relative">
          <Input
            placeholder={placeholder}
            value={value}
            onChange={(e) => {
              onValueChange(e.target.value)
              setSearchTerm(e.target.value)
            }}
            onFocus={() => setOpen(true)}
            className="w-full border-2 border-gray-200 focus:border-orange-500 rounded-xl p-3 transition-all duration-300 bg-gradient-to-r from-white to-gray-50 text-gray-900 placeholder-gray-700"
          />
          <ChevronsUpDown className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-50" />
        </div>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0" align="start">
        <Command>
          <CommandInput 
            placeholder="Cari nomor IKI..." 
            value={searchTerm}
            onValueChange={setSearchTerm}
          />
          <CommandEmpty>
            {loading ? "Mencari..." : "Tidak ada hasil"}
          </CommandEmpty>
          <CommandGroup>
            {suggestions.map((suggestion) => (
              <CommandItem
                key={suggestion.kode_iki}
                value={suggestion.kode_iki}
                onSelect={() => handleSelect(suggestion.kode_iki)}
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    value === suggestion.kode_iki ? "opacity-100" : "opacity-0"
                  )}
                />
                <div>
                  <div className="font-medium">{suggestion.kode_iki}</div>
                  <div className="text-sm text-gray-500">
                    {suggestion.id_project} - {suggestion.tahun}
                  </div>
                </div>
              </CommandItem>
            ))}
          </CommandGroup>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
